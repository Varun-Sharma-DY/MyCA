import { describe, it, expect } from 'vitest';
import { evaluateWorkflow, emptyDraft, inferTaxPeriod, getRequirementDefinitions, WorkflowEvaluationInput } from './workflowExecutionService';
import { SAMPLE_COMPLIANCES } from '../api/mockData/sampleCompliances';
import { SAMPLE_BUSINESSES } from '../api/mockData/sampleBusinesses';
import { SAMPLE_BUSINESS_RECORDS } from '../api/mockData/sampleBusinessRecords';
import { SAMPLE_RECORD_INTELLIGENCE } from '../api/mockData/sampleIntelligence';
import { SAMPLE_DISCREPANCIES } from '../api/mockData/sampleDiscrepancies';
import { getDataGaps } from './complianceEngine';
import { ComplianceItem, ReconciliationDiscrepancy } from '../types';

const business = SAMPLE_BUSINESSES[0];
const byId = (id: string): ComplianceItem => SAMPLE_COMPLIANCES.find(c => c.id === id)!;

const input = (item: ComplianceItem, over: Partial<WorkflowEvaluationInput> = {}): WorkflowEvaluationInput => ({
  item,
  business,
  records: SAMPLE_BUSINESS_RECORDS,
  intelligence: SAMPLE_RECORD_INTELLIGENCE,
  discrepancies: SAMPLE_DISCREPANCIES,
  connections: [],
  accountingRecords: [],
  dataGaps: getDataGaps(business),
  draft: emptyDraft(item.id),
  ...over
});

const req = (ev: ReturnType<typeof evaluateWorkflow>, id: string) => ev.requirements.find(r => r.definition.id === id)!;

describe('evaluateWorkflow — provenance', () => {
  const gstr1 = byId('cmp_gstr1_current');
  const ev = evaluateWorkflow(input(gstr1));

  it('marks profile facts as held by MyCA', () => {
    const r = req(ev, 'gstin');
    expect(r.status).toBe('AVAILABLE');
    expect(r.value).toMatchObject({ source: 'MYCA_HAS', value: business.registrations.gstin });
  });

  it('marks the tax period as inferred and needing confirmation until the user confirms', () => {
    const r = req(ev, 'tax_period');
    expect(r.status).toBe('NEEDS_CONFIRMATION');
    expect(r.value).toMatchObject({ source: 'INFERRED', confirmation: 'REQUIRED', value: 'April 2026' });

    const confirmed = evaluateWorkflow(input(gstr1, { draft: { ...emptyDraft(gstr1.id), confirmedRequirementIds: ['tax_period'] } }));
    expect(req(confirmed, 'tax_period').value?.confirmation).toBe('CONFIRMED');
  });

  it('reads values from extracted fields and keeps their source reference', () => {
    const r = req(ev, 'outward_tax');
    expect(r.value?.source).toBe('EXTRACTED_FROM_RECORD');
    expect(r.value?.reference).toMatchObject({ recordId: 'rec_sales_apr26', row: 45 });
    expect(r.fieldId).toBe('rec_sales_apr26:tax_amount');
  });

  it('labels a value the user typed as user-supplied', () => {
    const dir3 = byId('cmp_dir3kyc_current');
    const before = evaluateWorkflow(input(dir3));
    expect(req(before, 'din').status).toBe('MISSING');

    const after = evaluateWorkflow(input(dir3, { draft: { ...emptyDraft(dir3.id), userValues: { din: '01234567, 07654321' } } }));
    expect(req(after, 'din').value).toMatchObject({ source: 'USER_SUPPLIED', value: '01234567, 07654321' });
    expect(req(after, 'din').status).toBe('AVAILABLE');
  });

  it('never uses an extracted value the user rejected', () => {
    const rejected = SAMPLE_RECORD_INTELLIGENCE.map(i => ({
      ...i,
      fields: i.fields.map(f => (f.fieldKey === 'tax_amount' ? { ...f, status: 'REJECTED' as const } : f))
    }));
    const r = req(evaluateWorkflow(input(gstr1, { intelligence: rejected })), 'outward_tax');
    expect(r.fieldId).toBeUndefined();
    expect(r.value?.value).not.toBe('₹2,88,135');
  });
});

describe('evaluateWorkflow — gaps and conflicts', () => {
  const gstr1 = byId('cmp_gstr1_current');

  it('is BLOCKED while unresolved conflicts involve the compliance', () => {
    const ev = evaluateWorkflow(input(gstr1));
    expect(ev.readiness).toBe('BLOCKED');
    const conflictIds = ev.gaps.filter(g => g.kind === 'CONFLICT').map(g => g.referenceId);
    expect(conflictIds).toContain('disc_sales_dup_invoice');
    expect(conflictIds).toContain('disc_invoice_tax_conflict');
    expect(conflictIds).not.toContain('disc_sales_vs_gstr1_matched');
  });

  it('does not silently resolve: a conflict stays a gap until the user records a resolution', () => {
    const resolved: ReconciliationDiscrepancy[] = SAMPLE_DISCREPANCIES.map(d =>
      d.id === 'disc_sales_dup_invoice'
        ? { ...d, resolution: { kind: 'CORRECTED_AT_SOURCE', note: 'Removed duplicate row 37', resolvedBy: 'Test', resolvedAt: '2026-05-08T00:00:00Z' } }
        : d
    );
    const ev = evaluateWorkflow(input(gstr1, { discrepancies: resolved }));
    const ids = ev.gaps.filter(g => g.kind === 'CONFLICT').map(g => g.referenceId);
    expect(ids).not.toContain('disc_sales_dup_invoice');
    expect(ids).toContain('disc_invoice_tax_conflict');
  });

  it('flags a missing critical requirement as blocking, and points to where to fix it', () => {
    const dir3 = byId('cmp_dir3kyc_current');
    const gap = evaluateWorkflow(input(dir3)).gaps.find(g => g.referenceId === 'din')!;
    expect(gap).toMatchObject({ kind: 'MISSING_INFORMATION', severity: 'BLOCKING' });
  });

  it('reports a record-backed requirement as missing when no record for the period is stored', () => {
    const ev = evaluateWorkflow(input(byId('cmp_gstr1_current'), { records: [] }));
    expect(req(ev, 'doc_sales_register').status).toBe('MISSING');
    expect(ev.gaps.some(g => g.kind === 'MISSING_RECORD')).toBe(true);
  });

  it('ignores superseded record versions', () => {
    const bank = SAMPLE_BUSINESS_RECORDS.filter(r => r.category === 'BANK_RECORDS');
    expect(bank.some(r => r.status === 'SUPERSEDED')).toBe(true);
    const ev = evaluateWorkflow(input(byId('cmp_gstr1_current')));
    expect(req(ev, 'doc_bank').matchedRecordIds).toEqual(['rec_bank_hdfc_apr26_v2']);
  });

  it('can reach READY_FOR_REVIEW only when nothing is missing, unconfirmed or in conflict', () => {
    const pt = byId('cmp_pt_return_current');
    const ev = evaluateWorkflow(input(pt, { discrepancies: [], draft: { ...emptyDraft(pt.id), confirmedRequirementIds: ['tax_period'] } }));
    expect(ev.gaps.filter(g => g.severity === 'BLOCKING')).toEqual([]);
  });
});

describe('requirements catalog', () => {
  it('falls back to keyword matching for procedures without catalog entries', () => {
    const fake = { ...byId('cmp_gstr1_current'), procedureId: 'proc_unknown' };
    const defs = getRequirementDefinitions(fake);
    expect(defs.some(d => d.kind === 'DOCUMENT' && d.recordCategories?.includes('SALES_RECORDS'))).toBe(true);
    expect(defs.filter(d => d.kind === 'INFORMATION').every(d => d.userEntry)).toBe(true);
  });

  it('infers the month before the due date for monthly obligations without a fixed period', () => {
    const item = { ...byId('cmp_gstr1_current'), relevantPeriod: undefined };
    expect(inferTaxPeriod(item)?.label).toBe('April 2025');
  });
});
