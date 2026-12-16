/**
 * A record is stored once and linked to any number of compliance workflows.
 * Links never copy the record — they only reference it by id.
 */
export type RecordLinkRole = 'REQUIRED_INPUT' | 'RECONCILIATION_SOURCE' | 'EVIDENCE';

export type RecordLinkOrigin = 'RULE' | 'USER' | 'COMPLETION';

export interface RecordComplianceLink {
  recordId: string;
  complianceId: string;
  complianceCode: string;
  complianceName: string;
  role: RecordLinkRole;
  origin: RecordLinkOrigin;
  /** Human-readable reason, e.g. "Required input: Sales Register". */
  reason: string;
}
