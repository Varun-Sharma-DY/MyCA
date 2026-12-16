import {
  BusinessRecordItem,
  ExtractedField,
  RecordDocumentKind,
  RecordIntelligence,
  RecordCategory,
  requiresConfirmation
} from '../types';
import { SAMPLE_RECORD_INTELLIGENCE } from '../api/mockData/sampleIntelligence';
import { executionRepository } from '../repositories/executionRepository';
import { recordsService } from './recordsService';
import { requirePermission } from './authorization';
import type { AuditAction, AuditValue } from '../types';

const { getStorage, setStorage, STORAGE_KEYS } = executionRepository;

interface FieldOverride {
  status: 'CONFIRMED' | 'CORRECTED' | 'REJECTED';
  value?: string;
  numericValue?: number;
  originalValue?: string;
  confirmedBy: string;
  confirmedAt: string;
}
type OverrideMap = Record<string, FieldOverride>;

const CATEGORY_TO_KIND: Record<RecordCategory, RecordDocumentKind> = {
  BANK_RECORDS: 'BANK_STATEMENT',
  SALES_RECORDS: 'SALES_INVOICE',
  PURCHASE_RECORDS: 'PURCHASE_INVOICE',
  EXPENSE_RECORDS: 'EXPENSE_BILL',
  ACCOUNTING_RECORDS: 'ACCOUNTING_EXPORT',
  TAX_RECORDS: 'TAX_DOCUMENT',
  PAYROLL: 'PAYROLL_DOCUMENT',
  OTHER_COMPLIANCE_RECORDS: 'GOVERNMENT_NOTICE',
  PERSONAL_FINANCES: 'TAX_DOCUMENT'
};

export const DOCUMENT_KIND_LABEL: Record<RecordDocumentKind, string> = {
  BANK_STATEMENT: 'Bank statement',
  SALES_INVOICE: 'Sales invoice',
  PURCHASE_INVOICE: 'Purchase invoice',
  EXPENSE_BILL: 'Expense bill',
  TAX_DOCUMENT: 'Tax document',
  PAYROLL_DOCUMENT: 'Payroll document',
  GOVERNMENT_NOTICE: 'Government notice',
  ACCOUNTING_EXPORT: 'Accounting export',
  REGISTER: 'Register'
};

/** Applies the user's confirmations/corrections on top of the extracted values. Pure. */
export function applyFieldOverrides(list: RecordIntelligence[], overrides: OverrideMap): RecordIntelligence[] {
  return list.map(intel => ({
    ...intel,
    fields: intel.fields.map(f => {
      const o = overrides[f.id];
      if (!o) return f;
      return {
        ...f,
        status: o.status,
        value: o.value ?? f.value,
        numericValue: o.numericValue ?? f.numericValue,
        originalValue: o.originalValue ?? f.originalValue,
        confirmedBy: o.confirmedBy,
        confirmedAt: o.confirmedAt
      };
    })
  }));
}

/** Fields the user still has to confirm before they are relied on. Pure. */
export function pendingConfirmations(list: RecordIntelligence[]): ExtractedField[] {
  return list.flatMap(i => i.fields).filter(f => f.status === 'NEEDS_CONFIRMATION');
}

/** True when a field's value may be used in a workflow (not rejected, not awaiting confirmation). */
export function isFieldUsable(f: ExtractedField): boolean {
  return f.status === 'AUTO_ACCEPTED' || f.status === 'CONFIRMED' || f.status === 'CORRECTED';
}

/** Builds extracted fields for a newly uploaded record from the summary the upload produced. */
export function buildIntelligenceForUpload(record: BusinessRecordItem): RecordIntelligence {
  const s = record.extractedSummary ?? {};
  const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
  const mk = (key: string, label: string, n: number | undefined, confidence: number, locator: string): ExtractedField | null => {
    if (n === undefined) return null;
    const importance = 'CRITICAL' as const;
    const base = { confidence, importance };
    return {
      id: `${record.id}:${key}`,
      recordId: record.id,
      fieldKey: key,
      label,
      value: inr(n),
      numericValue: n,
      ...base,
      status: requiresConfirmation(base) ? 'NEEDS_CONFIRMATION' : 'AUTO_ACCEPTED',
      reference: { recordId: record.id, recordName: record.name, page: 1, locator }
    };
  };
  const fields = [
    mk('total_credits', 'Total credits', s.totalCredits, 0.9, 'Statement summary'),
    mk('total_debits', 'Total debits', s.totalDebits, 0.9, 'Statement summary'),
    mk('total_invoice_value', 'Total invoice value', s.totalInvoiceValue, 0.88, 'Register grand total'),
    mk('tax_amount', 'Tax amount detected', s.taxAmountDetected, 0.84, 'Tax column total'),
    mk('itc_available', 'Input tax credit', s.itcAvailable, 0.84, 'ITC column total')
  ].filter((f): f is ExtractedField => f !== null);

  return {
    recordId: record.id,
    kind: CATEGORY_TO_KIND[record.category],
    extractedAt: new Date().toISOString(),
    extractionMethod: 'Upload extraction (demo parser)',
    metadata: [
      { label: 'File', value: record.name },
      { label: 'Period', value: record.period.label },
      { label: 'Source', value: record.accountSource },
      { label: 'Format', value: record.format }
    ],
    fields
  };
}

async function loadAll(): Promise<RecordIntelligence[]> {
  const uploaded = getStorage<RecordIntelligence[]>(STORAGE_KEYS.UPLOADED_INTELLIGENCE, []);
  const overrides = getStorage<OverrideMap>(STORAGE_KEYS.FIELD_OVERRIDES, {});
  return applyFieldOverrides([...SAMPLE_RECORD_INTELLIGENCE, ...uploaded], overrides);
}

async function audit(
  field: ExtractedField,
  eventType: 'FIELD_CONFIRMED' | 'FIELD_CORRECTED' | 'FIELD_REJECTED',
  userName: string,
  details: string,
  change: { action: AuditAction; previousValue: AuditValue; newValue: AuditValue }
) {
  const rec = await recordsService.getRecordById(field.recordId);
  await recordsService.appendAuditEvent({
    businessId: rec?.businessId ?? 'biz_sharma_eng_01',
    recordId: field.recordId,
    recordName: field.reference.recordName,
    eventType,
    userFullName: userName,
    details
  }, {
    action: change.action,
    entity: { type: 'EXTRACTED_FIELD', id: field.id, label: `${field.label} (${field.reference.recordName ?? field.recordId})` },
    previousValue: change.previousValue,
    newValue: change.newValue,
    context: 'Business Records → Extracted data'
  });
}

async function findField(fieldId: string): Promise<ExtractedField> {
  const all = await loadAll();
  const f = all.flatMap(i => i.fields).find(x => x.id === fieldId);
  if (!f) throw new Error('Extracted field not found.');
  return f;
}

export const documentIntelligenceService = {
  async getAllIntelligence(): Promise<RecordIntelligence[]> {
    return loadAll();
  },

  async getIntelligence(recordId: string): Promise<RecordIntelligence | undefined> {
    return (await loadAll()).find(i => i.recordId === recordId);
  },

  async confirmField(fieldId: string, userName: string): Promise<void> {
    requirePermission('records.confirm_data');
    const f = await findField(fieldId);
    const overrides = getStorage<OverrideMap>(STORAGE_KEYS.FIELD_OVERRIDES, {});
    overrides[fieldId] = { status: 'CONFIRMED', confirmedBy: userName, confirmedAt: new Date().toISOString() };
    setStorage(STORAGE_KEYS.FIELD_OVERRIDES, overrides);
    await audit(f, 'FIELD_CONFIRMED', userName, `Confirmed extracted "${f.label}" = ${f.value} (${f.reference.recordName ?? 'record'}${f.reference.page ? `, page ${f.reference.page}` : ''}).`, {
      action: 'RECORD_CONFIRMED',
      previousValue: { status: f.status, value: f.value },
      newValue: { status: 'CONFIRMED', value: f.value }
    });
  },

  async correctField(fieldId: string, newValue: string, userName: string): Promise<void> {
    requirePermission('records.confirm_data');
    const trimmed = newValue.trim();
    if (!trimmed) throw new Error('Enter the corrected value.');
    const f = await findField(fieldId);
    const numeric = Number(trimmed.replace(/[₹,\s]/g, ''));
    const overrides = getStorage<OverrideMap>(STORAGE_KEYS.FIELD_OVERRIDES, {});
    overrides[fieldId] = {
      status: 'CORRECTED',
      value: f.numericValue !== undefined && !Number.isNaN(numeric) ? `₹${numeric.toLocaleString('en-IN')}` : trimmed,
      numericValue: f.numericValue !== undefined && !Number.isNaN(numeric) ? numeric : undefined,
      originalValue: f.originalValue ?? f.value,
      confirmedBy: userName,
      confirmedAt: new Date().toISOString()
    };
    setStorage(STORAGE_KEYS.FIELD_OVERRIDES, overrides);
    await audit(f, 'FIELD_CORRECTED', userName, `Corrected "${f.label}" from ${f.originalValue ?? f.value} to ${overrides[fieldId].value}. Original extracted value retained.`, {
      action: 'OVERRIDE_APPLIED',
      previousValue: { value: f.originalValue ?? f.value },
      newValue: { value: overrides[fieldId].value ?? trimmed, originalRetained: true }
    });
  },

  async rejectField(fieldId: string, userName: string): Promise<void> {
    requirePermission('records.confirm_data');
    const f = await findField(fieldId);
    const overrides = getStorage<OverrideMap>(STORAGE_KEYS.FIELD_OVERRIDES, {});
    overrides[fieldId] = { status: 'REJECTED', originalValue: f.originalValue ?? f.value, confirmedBy: userName, confirmedAt: new Date().toISOString() };
    setStorage(STORAGE_KEYS.FIELD_OVERRIDES, overrides);
    await audit(f, 'FIELD_REJECTED', userName, `Rejected extracted "${f.label}" (${f.value}) as incorrect. It will not be used in any workflow.`, {
      action: 'OVERRIDE_APPLIED',
      previousValue: { status: f.status, value: f.value },
      newValue: { status: 'REJECTED', usedInWorkflows: false }
    });
  },

  /** Called after an upload so the new record immediately has structured fields awaiting confirmation. */
  async seedForUploadedRecord(record: BusinessRecordItem): Promise<RecordIntelligence> {
    const intel = buildIntelligenceForUpload(record);
    const uploaded = getStorage<RecordIntelligence[]>(STORAGE_KEYS.UPLOADED_INTELLIGENCE, []);
    setStorage(STORAGE_KEYS.UPLOADED_INTELLIGENCE, [intel, ...uploaded.filter(u => u.recordId !== record.id)]);
    return intel;
  }
};
