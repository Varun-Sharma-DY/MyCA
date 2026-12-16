import { SourceReference } from './provenance';

export type ReconciliationItemStatus =
  | 'MATCHED'
  | 'PARTIALLY_MATCHED'
  | 'MISSING'
  | 'DUPLICATE'
  | 'CONFLICT'
  | 'NEEDS_REVIEW';

export type ReconciliationSourceType =
  | 'BANK'
  | 'SALES'
  | 'PURCHASE'
  | 'INVOICE'
  | 'ACCOUNTING_SOFTWARE'
  | 'GST'
  | 'TDS'
  | 'PAYROLL'
  | 'GOVERNMENT_NOTICE'
  | 'USER_ENTERED';

/** One source's version of the same fact. A discrepancy always carries at least two. */
export interface DiscrepancyValue {
  sourceType: ReconciliationSourceType;
  sourceLabel: string;
  /** Display value. `null` amount + "Not found" text means this source has no entry at all. */
  displayValue: string;
  amount?: number;
  reference?: SourceReference;
}

export type DiscrepancyResolutionKind =
  | 'ACCEPT_SOURCE'      // User decided one source is right (names which)
  | 'CORRECTED_AT_SOURCE' // User fixed the underlying record elsewhere
  | 'EXPLAINED'          // User supplied an explanation; values left as they are
  | 'ESCALATED'          // Handed to a professional
  | 'DEFERRED';          // Consciously postponed

export interface DiscrepancyResolution {
  kind: DiscrepancyResolutionKind;
  /** Required. Conflicts are never resolved without the user saying why. */
  note: string;
  acceptedSourceLabel?: string;
  resolvedBy: string;
  resolvedAt: string;
}

export interface ReconciliationDiscrepancy {
  id: string;
  businessId: string;
  /** Aggregate ReconciliationStream this belongs to, if any. */
  streamId?: string;
  /** Period code, e.g. "2026-04". */
  periodCode: string;
  periodLabel: string;
  date?: string;
  status: ReconciliationItemStatus;
  title: string;
  /** Plain-language statement of what conflicts. */
  whatConflicts: string;
  values: DiscrepancyValue[];
  /** Difference in ₹ where it is meaningful. */
  amount?: number;
  suggestedAction: string;
  relatedComplianceIds: string[];
  /** Records the conflicting values came from. */
  relatedRecordIds: string[];
  /** Present only after an explicit user action. The original conflict is never altered. */
  resolution?: DiscrepancyResolution;
}

export const RECONCILIATION_STATUS_LABEL: Record<ReconciliationItemStatus, string> = {
  MATCHED: 'Matched',
  PARTIALLY_MATCHED: 'Partially matched',
  MISSING: 'Missing',
  DUPLICATE: 'Duplicate',
  CONFLICT: 'Conflict',
  NEEDS_REVIEW: 'Needs review'
};

/** Statuses that need a human decision. MATCHED never does. */
export function isOpenDiscrepancy(d: Pick<ReconciliationDiscrepancy, 'status' | 'resolution'>): boolean {
  return d.status !== 'MATCHED' && !d.resolution;
}
