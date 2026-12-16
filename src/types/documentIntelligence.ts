import { SourceReference } from './provenance';

export type RecordDocumentKind =
  | 'BANK_STATEMENT'
  | 'SALES_INVOICE'
  | 'PURCHASE_INVOICE'
  | 'EXPENSE_BILL'
  | 'TAX_DOCUMENT'
  | 'PAYROLL_DOCUMENT'
  | 'GOVERNMENT_NOTICE'
  | 'ACCOUNTING_EXPORT'
  | 'REGISTER';

export type ExtractionConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type ExtractedFieldStatus =
  | 'AUTO_ACCEPTED'        // High confidence, standard importance — no confirmation needed
  | 'NEEDS_CONFIRMATION'   // Low confidence or critical field — the user must confirm
  | 'CONFIRMED'            // User confirmed as extracted
  | 'CORRECTED'            // User changed the value (original retained)
  | 'REJECTED';            // User says this extraction is wrong; value must not be used

export type FieldImportance = 'CRITICAL' | 'STANDARD';

export interface ExtractedField {
  id: string;
  recordId: string;
  fieldKey: string;
  label: string;
  value: string;
  /** Numeric amount for money fields, so reconciliation/workflows can use it directly. */
  numericValue?: number;
  confidence: number; // 0–1
  importance: FieldImportance;
  status: ExtractedFieldStatus;
  /** Where in the document this was read from. Always present for extracted fields. */
  reference: SourceReference;
  originalValue?: string;
  confirmedBy?: string;
  confirmedAt?: string;
}

export interface RecordIntelligence {
  recordId: string;
  kind: RecordDocumentKind;
  /** Structured document metadata (issuer, number, dates, counterparty, ...). */
  metadata: { label: string; value: string }[];
  fields: ExtractedField[];
  extractedAt: string;
  extractionMethod: string;
}

export const CONFIDENCE_HIGH_THRESHOLD = 0.9;
export const CONFIDENCE_MEDIUM_THRESHOLD = 0.75;
/** Below this, even a standard field must be confirmed by the user before it is relied on. */
export const CONFIRMATION_THRESHOLD = 0.85;

export function confidenceLevelOf(confidence: number): ExtractionConfidenceLevel {
  if (confidence >= CONFIDENCE_HIGH_THRESHOLD) return 'HIGH';
  if (confidence >= CONFIDENCE_MEDIUM_THRESHOLD) return 'MEDIUM';
  return 'LOW';
}

/** CRITICAL fields always need explicit confirmation; STANDARD ones only when confidence is below threshold. */
export function requiresConfirmation(field: Pick<ExtractedField, 'importance' | 'confidence'>): boolean {
  return field.importance === 'CRITICAL' || field.confidence < CONFIRMATION_THRESHOLD;
}
