import { describe, it, expect, beforeAll } from 'vitest';
import { setSessionActor } from './sessionActor';
import { installStorageStub } from '../test/storageStub';
import { buildRecordLinks, linksForRecord, linksForCompliance } from './recordLinkService';
import { assessEscalation, buildHandoffSummary, CONFLICT_ESCALATION_AMOUNT } from './escalationService';
import { evaluateWorkflow, emptyDraft } from './workflowExecutionService';
import { summarizeDiscrepancies, applyResolutions, discrepanciesForCompliance, reconciliationService } from './reconciliationService';
import { applyFieldOverrides, pendingConfirmations, buildIntelligenceForUpload, isFieldUsable } from './documentIntelligenceService';
import { SAMPLE_COMPLIANCES } from '../api/mockData/sampleCompliances';
import { SAMPLE_BUSINESSES } from '../api/mockData/sampleBusinesses';
import { SAMPLE_BUSINESS_RECORDS } from '../api/mockData/sampleBusinessRecords';
import { SAMPLE_RECORD_INTELLIGENCE } from '../api/mockData/sampleIntelligence';
import { SAMPLE_DISCREPANCIES } from '../api/mockData/sampleDiscrepancies';
import { getDataGaps } from './complianceEngine';
import { confidenceLevelOf, requiresConfirmation, resolveProvenanceKind, formatSourceReference, isOpenDiscrepancy, ComplianceItem } from '../types';

const business = SAMPLE_BUSINESSES[0];

beforeAll(() => {
  installStorageStub();
  setSessionActor({ userId: 'usr_test', name: 'Test Owner', role: 'OWNER', businessId: business.id });
});
const byId = (id: string): ComplianceItem => SAMPLE_COMPLIANCES.find(c => c.id === id)!;
const evaluate = (item: ComplianceItem, discrepancies = SAMPLE_DISCREPANCIES) =>
  evaluateWorkflow({ item, business, records: SAMPLE_BUSINESS_RECORDS, intelligence: SAMPLE_RECORD_INTELLIGENCE, discrepancies, connections: [], accountingRecords: [], dataGaps: getDataGaps(business), draft: emptyDraft(item.id) });

describe('record ↔ compliance links', () => {
  const base = { records: SAMPLE_BUSINESS_RECORDS, compliances: SAMPLE_COMPLIANCES, discrepancies: SAMPLE_DISCREPANCIES, completions: [], userLinks: [] };
  const links = buildRecordLinks(base);

  it('lets one record serve several compliances without duplicating it', () => {
    const sales = linksForRecord(links, 'rec_sales_apr26').map(l => l.complianceCode);
    expect(sales).toEqual(expect.arrayContaining(['GSTR-1', 'GSTR-3B']));
    const pairs = links.map(l => `${l.recordId}|${l.complianceId}`);
    expect(new Set(pairs).size).toBe(pairs.length); // exactly one link per record/compliance pair
  });

  it('links payroll records to all payroll obligations', () => {
    const codes = linksForRecord(links, 'rec_payroll_apr26').map(l => l.complianceCode);
    expect(codes).toEqual(expect.arrayContaining(['EPFO-ECR', 'ESIC-MONTHLY', 'PTRC-IIIB']));
  });

  it('never links a superseded version', () => {
    expect(linksForRecord(links, 'rec_bank_hdfc_apr26_v1')).toEqual([]);
  });

  it('adds reconciliation involvement and merges reasons into the same link', () => {
    const l = links.find(x => x.recordId === 'rec_sales_apr26' && x.complianceCode === 'GSTR-1')!;
    expect(l.reason).toContain('Required input');
    expect(l.reason).toContain('reconciliation');
  });

  it('turns user links and saved completions into EVIDENCE links', () => {
    const withUser = buildRecordLinks({ ...base, userLinks: [{ recordId: 'rec_bill_expense_power', complianceId: 'cmp_gstr3b_current', linkedBy: 'Test', linkedAt: '' }] });
    expect(linksForCompliance(withUser, 'cmp_gstr3b_current').find(l => l.recordId === 'rec_bill_expense_power')).toMatchObject({ role: 'EVIDENCE', origin: 'USER' });
  });
});

describe('professional assistance', () => {
  const assess = (id: string, discrepancies = SAMPLE_DISCREPANCIES) => {
    const item = byId(id);
    return assessEscalation({ item, business, evaluation: evaluate(item, discrepancies), discrepancies, records: [] });
  };

  it('does not imply every compliance needs a CA', () => {
    const a = assess('cmp_pt_return_current', []);
    expect(a.level).toBe('NOT_NEEDED');
    expect(a.reasons).toEqual([]);
  });

  it('requires assistance for certification and for replies to notices', () => {
    expect(assess('cmp_mca_aoc4_fy').level).toBe('REQUIRED');
    expect(assess('cmp_mca_aoc4_fy').reasons.some(r => r.trigger === 'CERTIFICATION')).toBe(true);
    const notice = assess('cmp_asmt10_notice');
    expect(notice.level).toBe('REQUIRED');
    expect(notice.reasons.map(r => r.trigger)).toEqual(expect.arrayContaining(['COMPLEX_NOTICE', 'LITIGATION']));
  });

  it('recommends (not requires) assistance for large unresolved conflicts', () => {
    const a = assess('cmp_gstr1_current');
    expect(SAMPLE_DISCREPANCIES.some(d => (d.amount ?? 0) >= CONFLICT_ESCALATION_AMOUNT && d.relatedComplianceIds.includes('cmp_gstr1_current'))).toBe(true);
    expect(a.level).toBe('RECOMMENDED');
  });

  it('lists what is available, what is unresolved and what to review', () => {
    const a = assess('cmp_gstr1_current');
    expect(a.availableInformation.some(x => x.startsWith('GSTIN'))).toBe(true);
    expect(a.unresolved.length).toBeGreaterThan(0);
    expect(a.reviewerChecklist.length).toBeGreaterThan(1);
    expect(a.procedure.code).toBe('GSTR-1');
  });

  it('builds a handoff that says nothing was sent', () => {
    const item = byId('cmp_asmt10_notice');
    const text = buildHandoffSummary(assess('cmp_asmt10_notice'), item, business, 'Call on Friday');
    expect(text).toContain('not sent anywhere');
    expect(text).toContain('does not file anything');
    expect(text).toContain('Call on Friday');
  });
});

describe('reconciliation', () => {
  it('supports all six statuses in the demo data', () => {
    const s = summarizeDiscrepancies(SAMPLE_DISCREPANCIES);
    (['MATCHED', 'PARTIALLY_MATCHED', 'MISSING', 'DUPLICATE', 'CONFLICT', 'NEEDS_REVIEW'] as const).forEach(k => expect(s.byStatus[k]).toBeGreaterThan(0));
  });

  it('every discrepancy names at least two sources and a next action, with references', () => {
    for (const d of SAMPLE_DISCREPANCIES) {
      expect(d.values.length).toBeGreaterThanOrEqual(2);
      expect(d.suggestedAction).toBeTruthy();
      if (d.status !== 'MATCHED') expect(d.values.some(v => v.reference)).toBe(true);
    }
  });

  it('only counts an item as resolved after an explicit resolution, and leaves the values untouched', () => {
    const target = SAMPLE_DISCREPANCIES.find(d => d.id === 'disc_tally_extra_payments')!;
    expect(isOpenDiscrepancy(target)).toBe(true);
    const [after] = applyResolutions([target], { [target.id]: { kind: 'EXPLAINED', note: 'Cheques issued not yet presented', resolvedBy: 'T', resolvedAt: '' } });
    expect(isOpenDiscrepancy(after)).toBe(false);
    expect(after.values).toEqual(target.values);
    expect(after.status).toBe(target.status);
  });

  it('refuses to resolve without a note', async () => {
    const d = SAMPLE_DISCREPANCIES[1];
    await expect(reconciliationService.resolveDiscrepancy(d, { kind: 'EXPLAINED', note: '   ' }, 'T')).rejects.toThrow(/note/i);
    await expect(reconciliationService.resolveDiscrepancy(d, { kind: 'ACCEPT_SOURCE', note: 'ok' }, 'T')).rejects.toThrow(/source/i);
  });

  it('finds the discrepancies that affect a compliance', () => {
    expect(discrepanciesForCompliance(SAMPLE_DISCREPANCIES, 'cmp_tds_challan_current').length).toBeGreaterThan(0);
  });
});

describe('document intelligence', () => {
  it('requires confirmation for critical fields and for low-confidence standard fields', () => {
    expect(requiresConfirmation({ importance: 'CRITICAL', confidence: 0.99 })).toBe(true);
    expect(requiresConfirmation({ importance: 'STANDARD', confidence: 0.8 })).toBe(true);
    expect(requiresConfirmation({ importance: 'STANDARD', confidence: 0.95 })).toBe(false);
  });

  it('maps confidence to a level', () => {
    expect(confidenceLevelOf(0.95)).toBe('HIGH');
    expect(confidenceLevelOf(0.8)).toBe('MEDIUM');
    expect(confidenceLevelOf(0.6)).toBe('LOW');
  });

  it('keeps a source reference on every extracted value', () => {
    for (const i of SAMPLE_RECORD_INTELLIGENCE) for (const f of i.fields) {
      expect(f.reference.recordId).toBe(i.recordId);
      expect(f.reference.page !== undefined || f.reference.row !== undefined || !!f.reference.locator).toBe(true);
    }
  });

  it('covers bank statements, invoices, bills, tax, payroll and notices', () => {
    const kinds = new Set(SAMPLE_RECORD_INTELLIGENCE.map(i => i.kind));
    (['BANK_STATEMENT', 'SALES_INVOICE', 'PURCHASE_INVOICE', 'EXPENSE_BILL', 'TAX_DOCUMENT', 'PAYROLL_DOCUMENT', 'GOVERNMENT_NOTICE'] as const).forEach(k => expect(kinds.has(k)).toBe(true));
  });

  it('applies user corrections on top without losing the original, and excludes rejected values', () => {
    const [applied] = applyFieldOverrides(
      SAMPLE_RECORD_INTELLIGENCE.filter(i => i.recordId === 'rec_inv_sales_0091'),
      {
        'rec_inv_sales_0091:tax_amount': { status: 'CORRECTED', value: '₹1,35,000', originalValue: '₹1,35,000', confirmedBy: 'T', confirmedAt: '' },
        'rec_inv_sales_0091:buyer_gstin': { status: 'REJECTED', originalValue: '27AAACM1234F1Z8', confirmedBy: 'T', confirmedAt: '' }
      }
    );
    expect(applied.fields.find(f => f.fieldKey === 'tax_amount')?.status).toBe('CORRECTED');
    expect(isFieldUsable(applied.fields.find(f => f.fieldKey === 'buyer_gstin')!)).toBe(false);
    expect(pendingConfirmations([applied]).map(f => f.fieldKey)).not.toContain('tax_amount');
  });

  it('gives an uploaded record structured fields that await confirmation', () => {
    const rec = SAMPLE_BUSINESS_RECORDS.find(r => r.id === 'rec_sales_apr26')!;
    const intel = buildIntelligenceForUpload(rec);
    expect(intel.fields.length).toBeGreaterThan(0);
    expect(intel.fields.every(f => f.status === 'NEEDS_CONFIRMATION')).toBe(true);
    expect(intel.fields.every(f => f.reference.recordId === rec.id)).toBe(true);
  });
});

describe('provenance helpers', () => {
  it('shows NEEDS_CONFIRMATION above the underlying source', () => {
    expect(resolveProvenanceKind({ source: 'EXTRACTED_FROM_RECORD', confirmation: 'REQUIRED' })).toBe('NEEDS_CONFIRMATION');
    expect(resolveProvenanceKind({ source: 'EXTRACTED_FROM_RECORD', confirmation: 'CONFIRMED' })).toBe('EXTRACTED');
    expect(resolveProvenanceKind({ source: 'INFERRED', confirmation: 'NOT_REQUIRED' })).toBe('INFERRED');
    expect(resolveProvenanceKind({ source: 'USER_SUPPLIED', confirmation: 'NOT_REQUIRED' })).toBe('USER_SUPPLIED');
    expect(resolveProvenanceKind({ source: 'MYCA_HAS', confirmation: 'NOT_REQUIRED' })).toBe('MYCA_HAS');
  });

  it('formats a reference down to page and row', () => {
    expect(formatSourceReference({ recordName: 'a.pdf', page: 7, row: 18 })).toBe('a.pdf · page 7 · row 18');
    expect(formatSourceReference(undefined)).toBe('');
  });
});
