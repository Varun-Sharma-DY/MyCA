/**
 * Information provenance — every value MyCA shows in a workflow says where
 * it came from, so the user can tell what MyCA has, what it inferred, what
 * they supplied, what was extracted from a record, and what still needs
 * their confirmation.
 */

export type InformationSource =
  | 'MYCA_HAS'              // Stored in MyCA already (business profile, connected system, stored record)
  | 'INFERRED'              // Derived by MyCA from other information — not stated anywhere directly
  | 'USER_SUPPLIED'         // Typed in by the user
  | 'EXTRACTED_FROM_RECORD'; // Read out of an uploaded document / accounting data

export type ConfirmationState = 'NOT_REQUIRED' | 'REQUIRED' | 'CONFIRMED';

/** What the UI actually shows. NEEDS_CONFIRMATION takes precedence over the underlying source. */
export type ProvenanceKind = 'MYCA_HAS' | 'INFERRED' | 'USER_SUPPLIED' | 'EXTRACTED' | 'NEEDS_CONFIRMATION';

/** Pinpoints where a value came from, as precisely as the source allows. */
export interface SourceReference {
  recordId?: string;
  recordName?: string;
  page?: number;
  row?: number;
  cell?: string;
  /** Free-text locator for sources without pages/rows, e.g. "Voucher TP-VCH-2026-04-184" or "Business Profile → Tax". */
  locator?: string;
  sourceSystem?: string;
}

export interface ProvenancedValue {
  value: string;
  source: InformationSource;
  confirmation: ConfirmationState;
  /** 0–1, only for extracted values. */
  confidence?: number;
  reference?: SourceReference;
  /** Why MyCA inferred this, for INFERRED values. */
  inferenceBasis?: string;
}

export function resolveProvenanceKind(v: Pick<ProvenancedValue, 'source' | 'confirmation'>): ProvenanceKind {
  if (v.confirmation === 'REQUIRED') return 'NEEDS_CONFIRMATION';
  switch (v.source) {
    case 'MYCA_HAS': return 'MYCA_HAS';
    case 'INFERRED': return 'INFERRED';
    case 'USER_SUPPLIED': return 'USER_SUPPLIED';
    case 'EXTRACTED_FROM_RECORD': return 'EXTRACTED';
  }
}

export function formatSourceReference(ref?: SourceReference): string {
  if (!ref) return '';
  const parts: string[] = [];
  if (ref.recordName) parts.push(ref.recordName);
  if (ref.page !== undefined) parts.push(`page ${ref.page}`);
  if (ref.row !== undefined) parts.push(`row ${ref.row}`);
  if (ref.cell) parts.push(`cell ${ref.cell}`);
  if (ref.locator) parts.push(ref.locator);
  if (ref.sourceSystem && !ref.recordName) parts.push(ref.sourceSystem);
  return parts.join(' · ');
}
