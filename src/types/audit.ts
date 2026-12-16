import type { UserRole } from './business';

export type AuditCategory =
  | 'PROFILE'
  | 'RECORDS'
  | 'COMPLIANCE'
  | 'WORKFLOW'
  | 'RECONCILIATION'
  | 'ACCESS'
  | 'OVERRIDE'
  | 'NOTICES'
  | 'SETTINGS'
  | 'DATA'
  | 'SECURITY';

export type AuditAction =
  | 'PROFILE_UPDATED'
  | 'ACCOUNT_UPDATED'
  | 'RECORD_UPLOADED'
  | 'RECORD_EDITED'
  | 'RECORD_CONFIRMED'
  | 'RECORD_VERSION_REPLACED'
  | 'RECORD_LINKED'
  | 'COMPLIANCE_STATUS_CHANGED'
  | 'WORKFLOW_ACTION'
  | 'RECONCILIATION_DECISION'
  | 'RECONCILIATION_REOPENED'
  | 'MEMBER_INVITED'
  | 'MEMBER_ROLE_CHANGED'
  | 'MEMBER_STATUS_CHANGED'
  | 'OVERRIDE_APPLIED'
  | 'NOTICE_RECORDED'
  | 'NOTICE_UPDATED'
  | 'NOTICE_STATUS_CHANGED'
  | 'NOTICE_DOCUMENT_ADDED'
  | 'NOTICE_NOTE_ADDED'
  | 'NOTICE_HANDOFF_PREPARED'
  | 'PREFERENCES_CHANGED'
  | 'DATA_EXPORTED'
  | 'SESSION_SIGNED_IN'
  | 'SESSION_SIGNED_OUT'
  | 'PERMISSION_DENIED';

export type AuditEntityType =
  | 'BUSINESS'
  | 'USER'
  | 'MEMBER'
  | 'RECORD'
  | 'EXTRACTED_FIELD'
  | 'COMPLIANCE'
  | 'DISCREPANCY'
  | 'NOTICE'
  | 'SETTINGS'
  | 'EXPORT'
  | 'SESSION';

export type AuditSource = 'USER_INTERFACE' | 'SYSTEM' | 'IMPORT' | 'INTEGRATION' | 'DEMO_SEED';

export type AuditValue = string | number | boolean | null | Record<string, unknown>;

export interface AuditActor {
  userId: string;
  name: string;
  role?: UserRole | null;
}

export interface AuditEntity {
  type: AuditEntityType;
  id: string;
  label: string;
}

/**
 * One append-only ledger entry. `hash` covers the entry's content plus the
 * previous entry's hash, so editing or removing any earlier entry is detectable
 * (see auditService.verifyChain). Entries are never updated or deleted.
 */
export interface AuditLogEntry {
  id: string;
  businessId: string;
  /** Position in this business's chain, starting at 1. */
  sequence: number;
  timestamp: string;
  actor: AuditActor;
  action: AuditAction;
  category: AuditCategory;
  entity: AuditEntity;
  summary: string;
  previousValue?: AuditValue;
  newValue?: AuditValue;
  source: AuditSource;
  /** Where in the app it happened, e.g. "Compliance workflow · GSTR-1 · step 9". */
  context?: string;
  /** Set when the same event also exists in an older per-feature trail, so views don't list it twice. */
  legacyEventId?: string;
  prevHash: string;
  hash: string;
}

export interface AuditRecordInput {
  businessId?: string;
  action: AuditAction;
  entity: AuditEntity;
  summary: string;
  previousValue?: AuditValue;
  newValue?: AuditValue;
  source?: AuditSource;
  context?: string;
  legacyEventId?: string;
  /** Overrides the signed-in actor (sign-in itself happens before an actor exists). */
  actor?: AuditActor;
  /** Overrides the timestamp. Only used to seed demo history. */
  timestamp?: string;
}

/** A row in the Activity History view: a ledger entry, or an older event from a per-feature trail. */
export interface ActivityHistoryItem {
  id: string;
  businessId: string;
  timestamp: string;
  actorName: string;
  actorRole?: UserRole | null;
  action: AuditAction | 'LEGACY';
  actionLabel: string;
  category: AuditCategory;
  entity: AuditEntity;
  summary: string;
  previousValue?: AuditValue;
  newValue?: AuditValue;
  source: AuditSource;
  context?: string;
  /** CHAIN: hash-linked ledger entry. LEGACY: recorded by an earlier per-feature trail (no hash chain). */
  integrity: 'CHAIN' | 'LEGACY';
  sequence?: number;
}

export interface ChainVerification {
  ok: boolean;
  checked: number;
  /** Sequence number of the first entry that fails, if any. */
  brokenAtSequence?: number;
  reason?: string;
}

export interface ActivityHistoryFilter {
  category?: AuditCategory | 'ALL';
  actorName?: string;
  query?: string;
  from?: string;
  to?: string;
}
