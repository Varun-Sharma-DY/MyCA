import {
  AccountingConnection,
  AccountingDataSummary,
  Business,
  BusinessRecordItem,
  ComplianceItem,
  DataGap,
  ExtractedField,
  NormalizedAccountingRecord,
  ProvenancedValue,
  ReconciliationDiscrepancy,
  RecordCategory,
  RecordIntelligence,
  RequirementCheck,
  RequirementDefinition,
  WorkflowCompletionRecord,
  WorkflowDraft,
  WorkflowEvaluation,
  WorkflowGap,
  isOpenDiscrepancy
} from '../types';
import { REQUIREMENT_CATALOG } from '../api/mockData/sampleRequirements';
import { executionRepository } from '../repositories/executionRepository';
import { recordsService } from './recordsService';
import { requirePermission } from './authorization';
import { isFieldUsable } from './documentIntelligenceService';

const { getStorage, setStorage, STORAGE_KEYS } = executionRepository;

// ---------------------------------------------------------------------------
// Requirement definitions
// ---------------------------------------------------------------------------

const DOC_KEYWORDS: { pattern: RegExp; categories: RecordCategory[] }[] = [
  { pattern: /sales|invoice|outward|export/i, categories: ['SALES_RECORDS'] },
  { pattern: /purchase|vendor|inward|itc/i, categories: ['PURCHASE_RECORDS'] },
  { pattern: /bank|statement/i, categories: ['BANK_RECORDS'] },
  { pattern: /payroll|salary|wage|epf|esic/i, categories: ['PAYROLL'] },
  { pattern: /challan|tds|tax/i, categories: ['TAX_RECORDS'] },
  { pattern: /tally|ledger|erp|accounting|trial balance|daybook/i, categories: ['ACCOUNTING_RECORDS'] },
  { pattern: /notice|order|board|resolution|audit/i, categories: ['OTHER_COMPLIANCE_RECORDS'] }
];

/** Catalog lookup, with a keyword-based fallback for procedures the catalog doesn't cover. */
export function getRequirementDefinitions(item: ComplianceItem): RequirementDefinition[] {
  const fromCatalog = REQUIREMENT_CATALOG[item.procedureId];
  if (fromCatalog) return fromCatalog;

  const infos: RequirementDefinition[] = item.requiredInformation.map((label, i) => ({
    id: `info_${i}`, kind: 'INFORMATION', label, userEntry: true
  }));
  const docs: RequirementDefinition[] = item.requiredDocuments.map((label, i) => ({
    id: `doc_${i}`,
    kind: 'DOCUMENT',
    label,
    recordCategories: DOC_KEYWORDS.find(k => k.pattern.test(label))?.categories
  }));
  return [...infos, ...docs];
}

// ---------------------------------------------------------------------------
// Evaluation (pure)
// ---------------------------------------------------------------------------

export interface WorkflowEvaluationInput {
  item: ComplianceItem;
  business: Business | null;
  records: BusinessRecordItem[];
  intelligence: RecordIntelligence[];
  discrepancies: ReconciliationDiscrepancy[];
  connections: AccountingConnection[];
  accountingRecords: NormalizedAccountingRecord[];
  dataGaps: DataGap[];
  draft: WorkflowDraft;
}

const getPath = (obj: unknown, path: string): string | undefined => {
  const v = path.split('.').reduce<unknown>((acc, key) => (acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[key] : undefined), obj);
  return typeof v === 'string' && v.trim() ? v : undefined;
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Tax period MyCA infers from the obligation. Always shown as inferred and needing confirmation. */
export function inferTaxPeriod(item: ComplianceItem): { label: string; basis: string } | null {
  if (item.relevantPeriod) {
    return { label: item.relevantPeriod.label, basis: `Period recorded against this obligation (${item.relevantPeriod.label}).` };
  }
  const due = new Date(item.dueDate);
  if (Number.isNaN(due.getTime())) return null;
  if (item.frequency === 'MONTHLY') {
    const prev = new Date(due.getFullYear(), due.getMonth() - 1, 1);
    return { label: `${MONTHS[prev.getMonth()]} ${prev.getFullYear()}`, basis: 'Monthly obligation — covers the month before the due date.' };
  }
  return null;
}

function candidateRecords(def: RequirementDefinition, item: ComplianceItem, records: BusinessRecordItem[]): BusinessRecordItem[] {
  if (!def.recordCategories?.length) return [];
  return records.filter(r =>
    r.isCurrentVersion &&
    r.status !== 'SUPERSEDED' &&
    r.status !== 'REJECTED' &&
    def.recordCategories!.includes(r.category) &&
    (def.periodAgnostic || !item.relevantPeriod || r.period.code === item.relevantPeriod.code)
  );
}

function openConflictsFor(item: ComplianceItem, recordIds: string[], discrepancies: ReconciliationDiscrepancy[]): string[] {
  return discrepancies
    .filter(d => isOpenDiscrepancy(d) && d.relatedComplianceIds.includes(item.id) && d.relatedRecordIds.some(id => recordIds.includes(id)))
    .map(d => d.id);
}

function evaluateRequirement(def: RequirementDefinition, input: WorkflowEvaluationInput): RequirementCheck {
  const { item, business, records, intelligence, discrepancies, draft } = input;
  const base: RequirementCheck = { definition: def, status: 'MISSING', matchedRecordIds: [], conflictIds: [] };

  // 1. The user typed it in this workflow.
  const typed = draft.userValues[def.id]?.trim();
  if (typed) {
    return { ...base, status: 'AVAILABLE', value: { value: typed, source: 'USER_SUPPLIED', confirmation: 'NOT_REQUIRED', reference: { locator: 'Entered by you in this workflow' } } };
  }

  // 2. MyCA already holds it (business profile).
  if (def.profileField) {
    const v = business ? getPath(business, def.profileField) : undefined;
    if (v) {
      return { ...base, status: 'AVAILABLE', value: { value: v, source: 'MYCA_HAS', confirmation: 'NOT_REQUIRED', reference: { locator: 'Business Profile' } } };
    }
    return { ...base, note: 'Not in your Business Profile yet.' };
  }

  // 3. MyCA infers it — always needs confirmation.
  if (def.inference === 'TAX_PERIOD') {
    const p = inferTaxPeriod(item);
    if (!p) return { ...base, note: 'MyCA could not work out the period — enter it yourself.' };
    const confirmed = draft.confirmedRequirementIds.includes(def.id);
    const value: ProvenancedValue = { value: p.label, source: 'INFERRED', confirmation: confirmed ? 'CONFIRMED' : 'REQUIRED', inferenceBasis: p.basis };
    return { ...base, status: confirmed ? 'AVAILABLE' : 'NEEDS_CONFIRMATION', value };
  }
  if (def.inference === 'TURNOVER_BAND') {
    const band = business?.financialProfile.turnoverRange;
    if (!band) return { ...base, note: 'No turnover band in your profile.' };
    const confirmed = draft.confirmedRequirementIds.includes(def.id);
    const value: ProvenancedValue = {
      value: `${band.replace(/_/g, ' ')} — ${band === 'BELOW_20L' || band === '20L_TO_40L' || band === '40L_TO_1_5CR' ? 'quarterly (QRMP) filing may be available' : 'monthly filing'}`,
      source: 'INFERRED',
      confirmation: confirmed ? 'CONFIRMED' : 'REQUIRED',
      inferenceBasis: 'Inferred from the turnover band in your Business Profile, which itself is unconfirmed against your records.'
    };
    return { ...base, status: confirmed ? 'AVAILABLE' : 'NEEDS_CONFIRMATION', value };
  }

  // 4. Extracted from a stored record.
  const candidates = candidateRecords(def, item, records);
  const candidateIds = candidates.map(r => r.id);

  if (def.extractedFieldKeys?.length) {
    const fields: ExtractedField[] = [];
    for (const rec of candidates) {
      const intel = intelligence.find(i => i.recordId === rec.id);
      if (!intel) continue;
      for (const key of def.extractedFieldKeys) {
        const f = intel.fields.find(x => x.fieldKey === key && x.status !== 'REJECTED');
        if (f) fields.push(f);
      }
    }
    if (fields.length) {
      const f = fields[0];
      const needs = f.status === 'NEEDS_CONFIRMATION';
      const value: ProvenancedValue = {
        value: f.value,
        source: 'EXTRACTED_FROM_RECORD',
        confirmation: needs ? 'REQUIRED' : f.status === 'CONFIRMED' || f.status === 'CORRECTED' ? 'CONFIRMED' : 'NOT_REQUIRED',
        confidence: f.confidence,
        reference: f.reference
      };
      const conflictIds = openConflictsFor(item, [f.recordId], discrepancies);
      const status = needs ? 'NEEDS_CONFIRMATION' : conflictIds.length ? 'CONFLICTING' : 'AVAILABLE';
      return { ...base, status, value, matchedRecordIds: [f.recordId], conflictIds, fieldId: f.id, note: needs ? 'Extracted from a record — confirm it before relying on it.' : undefined };
    }
    return { ...base, matchedRecordIds: candidateIds, note: candidates.length ? 'A matching record exists but no usable value has been extracted from it.' : 'No stored record provides this value yet.' };
  }

  // 5. A document requirement — satisfied by stored records.
  if (def.kind === 'DOCUMENT') {
    if (!candidates.length) return { ...base, note: 'No matching record is stored for this period.' };
    const conflictIds = openConflictsFor(item, candidateIds, discrepancies);
    const flagged = candidates.filter(r => r.status === 'NEEDS_REVIEW' || r.trustLevel === 'CONFLICTING');
    const unconfirmed = candidates.filter(r => !r.userConfirmedAccuracy);
    const value: ProvenancedValue = {
      value: candidates.map(r => r.name).join(', '),
      source: 'MYCA_HAS',
      confirmation: 'NOT_REQUIRED',
      reference: { recordId: candidates[0].id, recordName: candidates[0].name }
    };
    let status: RequirementCheck['status'] = 'AVAILABLE';
    let note: string | undefined;
    if (conflictIds.length) { status = 'CONFLICTING'; note = 'Unresolved discrepancies involve this record.'; }
    else if (flagged.length) { status = 'INCOMPLETE'; note = `${flagged[0].name} is flagged for review.`; }
    else if (unconfirmed.length === candidates.length) { status = 'NEEDS_CONFIRMATION'; value.confirmation = 'REQUIRED'; note = 'Stored, but its accuracy has not been confirmed by you.'; }
    return { ...base, status, value, matchedRecordIds: candidateIds, conflictIds, note };
  }

  // 6. Nothing supplies it: only the user can.
  return { ...base, note: def.userEntry ? 'Only you can supply this.' : undefined };
}

function summarizeAccounting(input: WorkflowEvaluationInput): AccountingDataSummary[] {
  const { item, connections, accountingRecords } = input;
  return connections.map(c => {
    const rows = accountingRecords.filter(r =>
      r.connectionId === c.id && (!item.relevantPeriod || r.accountingPeriod === item.relevantPeriod.label)
    );
    const review = rows.filter(r => r.requiresReview);
    return {
      provider: c.provider,
      providerName: c.providerName,
      status: c.status,
      lastSyncAt: c.lastSyncAt,
      isDemoConnection: c.isDemoConnection,
      importedForPeriod: rows.length,
      requiringReview: review.length,
      totalAmount: rows.reduce((s, r) => s + r.amount, 0),
      reviewReasons: review.map(r => r.reviewReason).filter((x): x is string => !!x)
    };
  });
}

export function evaluateWorkflow(input: WorkflowEvaluationInput): WorkflowEvaluation {
  const { item, discrepancies, dataGaps } = input;
  const requirements = getRequirementDefinitions(item).map(d => evaluateRequirement(d, input));
  const gaps: WorkflowGap[] = [];

  for (const r of requirements) {
    const d = r.definition;
    if (r.status === 'MISSING') {
      const isRecord = d.kind === 'DOCUMENT';
      gaps.push({
        id: `gap_${d.id}`,
        kind: isRecord ? 'MISSING_RECORD' : 'MISSING_INFORMATION',
        severity: d.critical ? 'BLOCKING' : 'REVIEW',
        title: `Missing: ${d.label}`,
        detail: r.note ?? 'Not available.',
        resolveHint: isRecord ? 'Upload the record in Business Records.' : d.profileField ? 'Add it to your Business Profile.' : 'Enter it in step 7.',
        resolveTab: isRecord ? 'documents' : d.profileField ? 'business' : undefined,
        referenceId: d.id
      });
    } else if (r.status === 'NEEDS_CONFIRMATION') {
      gaps.push({
        id: `gap_${d.id}`,
        kind: 'UNCONFIRMED_INFORMATION',
        severity: d.critical ? 'BLOCKING' : 'REVIEW',
        title: `Needs your confirmation: ${d.label}`,
        detail: `${r.value?.value ?? ''} — ${r.value?.source === 'INFERRED' ? 'inferred by MyCA' : 'not yet confirmed by you'}.`,
        resolveHint: 'Confirm it in step 7.',
        referenceId: d.id
      });
    } else if (r.status === 'INCOMPLETE') {
      gaps.push({
        id: `gap_${d.id}`, kind: 'INCOMPLETE_RECORD', severity: 'REVIEW', title: `Incomplete: ${d.label}`,
        detail: r.note ?? 'Record flagged for review.', resolveHint: 'Review the record in Business Records.', resolveTab: 'documents', referenceId: d.id
      });
    }
  }

  for (const disc of discrepancies.filter(x => isOpenDiscrepancy(x) && x.relatedComplianceIds.includes(item.id))) {
    gaps.push({
      id: `gap_${disc.id}`,
      kind: 'CONFLICT',
      severity: disc.status === 'CONFLICT' || disc.status === 'DUPLICATE' || disc.status === 'MISSING' ? 'BLOCKING' : 'REVIEW',
      title: disc.title,
      detail: disc.whatConflicts,
      resolveHint: disc.suggestedAction,
      resolveTab: 'documents',
      referenceId: disc.id
    });
  }

  for (const g of dataGaps.filter(x => x.affectedCategories.includes(item.category) && x.impact !== 'IMPROVES_ACCURACY')) {
    gaps.push({
      id: `gap_${g.id}`, kind: 'PROFILE_GAP', severity: 'BLOCKING', title: `Profile gap: ${g.fieldLabel}`,
      detail: g.reason, resolveHint: 'Add it in Business Profile → Tax.', resolveTab: 'business', referenceId: g.id
    });
  }

  const readiness = gaps.some(g => g.severity === 'BLOCKING') ? 'BLOCKED' : gaps.length ? 'NEEDS_ATTENTION' : 'READY_FOR_REVIEW';
  const matchedRecordIds = Array.from(new Set(requirements.flatMap(r => r.matchedRecordIds)));
  return { requirements, gaps, readiness, accounting: summarizeAccounting(input), matchedRecordIds };
}

// ---------------------------------------------------------------------------
// Persistence: drafts and user-recorded completions
// ---------------------------------------------------------------------------

type DraftMap = Record<string, WorkflowDraft>;

export const emptyDraft = (complianceId: string): WorkflowDraft => ({
  complianceId, userValues: {}, confirmedRequirementIds: [], evidenceRecordIds: [], updatedAt: new Date().toISOString()
});

export const workflowExecutionService = {
  getDraft(complianceId: string): WorkflowDraft {
    return getStorage<DraftMap>(STORAGE_KEYS.WORKFLOW_DRAFTS, {})[complianceId] ?? emptyDraft(complianceId);
  },

  saveDraft(draft: WorkflowDraft): WorkflowDraft {
    const saved = { ...draft, updatedAt: new Date().toISOString() };
    const map = getStorage<DraftMap>(STORAGE_KEYS.WORKFLOW_DRAFTS, {});
    map[draft.complianceId] = saved;
    setStorage(STORAGE_KEYS.WORKFLOW_DRAFTS, map);
    return saved;
  },

  getCompletions(businessId?: string): WorkflowCompletionRecord[] {
    const all = getStorage<WorkflowCompletionRecord[]>(STORAGE_KEYS.WORKFLOW_COMPLETIONS, []);
    return businessId ? all.filter(c => c.businessId === businessId) : all;
  },

  getCompletion(complianceId: string): WorkflowCompletionRecord | undefined {
    return this.getCompletions().find(c => c.complianceId === complianceId);
  },

  /**
   * Stores the user's statement that they completed the action, with the period,
   * reference and evidence they chose. MyCA submits nothing to any authority.
   */
  async saveCompletion(input: {
    item: ComplianceItem;
    businessId: string;
    userName: string;
    completedOn: string;
    referenceNumber: string;
    challanNumber?: string;
    amountPaid?: number;
    notes?: string;
    evidenceRecords: BusinessRecordItem[];
  }): Promise<WorkflowCompletionRecord> {
    requirePermission('compliance.record_completion');
    const { item } = input;
    if (!input.referenceNumber.trim()) throw new Error('Enter the reference / acknowledgement number from the portal or receipt.');
    if (!input.completedOn) throw new Error('Enter the date you completed the action.');

    const completion: WorkflowCompletionRecord = {
      id: `completion_${item.id}_${Date.now()}`,
      businessId: input.businessId,
      complianceId: item.id,
      complianceCode: item.code,
      complianceName: item.name,
      periodCode: item.relevantPeriod?.code,
      periodLabel: item.relevantPeriod?.label,
      completedOn: input.completedOn,
      recordedAt: new Date().toISOString(),
      recordedBy: input.userName,
      referenceNumber: input.referenceNumber.trim(),
      challanNumber: input.challanNumber?.trim() || undefined,
      amountPaid: input.amountPaid,
      notes: input.notes?.trim() || undefined,
      linkedRecordIds: input.evidenceRecords.map(r => r.id),
      evidence: input.evidenceRecords.map(r => ({ recordId: r.id, recordName: r.name, reference: { recordId: r.id, recordName: r.name } })),
      userAttestation: `${input.userName} states they completed this action outside MyCA on ${input.completedOn}. MyCA did not submit it to any government portal.`
    };

    const all = getStorage<WorkflowCompletionRecord[]>(STORAGE_KEYS.WORKFLOW_COMPLETIONS, []);
    setStorage(STORAGE_KEYS.WORKFLOW_COMPLETIONS, [completion, ...all.filter(c => c.complianceId !== item.id)]);

    await recordsService.appendAuditEvent({
      businessId: input.businessId,
      eventType: 'COMPLETION_RECORDED',
      userFullName: input.userName,
      details: `${item.code} (${item.relevantPeriod?.label ?? 'period not fixed'}): user recorded completion on ${input.completedOn}, reference ${completion.referenceNumber}, ${completion.evidence.length} evidence record(s). Recorded by the user — not submitted by MyCA.`
    });
    return completion;
  }
};
