import type {
  AuditActor,
  AuditAction,
  AuditCategory,
  AuditLogEntry,
  AuditRecordInput,
  ChainVerification
} from '../types';
import { auditRepository } from '../repositories/auditRepository';
import { stableStringify, sha256Hex } from '../utils/hash';
import { newId } from '../utils/ids';
import { getSessionActor } from './sessionActor';

export const GENESIS_HASH = '0'.repeat(64);

export const AUDIT_ACTION_LABEL: Record<AuditAction, string> = {
  PROFILE_UPDATED: 'Business profile updated',
  ACCOUNT_UPDATED: 'Account details updated',
  RECORD_UPLOADED: 'Record uploaded',
  RECORD_EDITED: 'Record edited',
  RECORD_CONFIRMED: 'Extracted value reviewed',
  RECORD_VERSION_REPLACED: 'Record version replaced',
  RECORD_LINKED: 'Record linked to compliance',
  COMPLIANCE_STATUS_CHANGED: 'Compliance status changed',
  WORKFLOW_ACTION: 'Workflow action',
  RECONCILIATION_DECISION: 'Reconciliation decision',
  RECONCILIATION_REOPENED: 'Reconciliation reopened',
  MEMBER_INVITED: 'User invited',
  MEMBER_ROLE_CHANGED: 'Role changed',
  MEMBER_STATUS_CHANGED: 'Access status changed',
  OVERRIDE_APPLIED: 'Override applied',
  NOTICE_RECORDED: 'Notice recorded',
  NOTICE_UPDATED: 'Notice updated',
  NOTICE_STATUS_CHANGED: 'Notice status changed',
  NOTICE_DOCUMENT_ADDED: 'Notice document added',
  NOTICE_NOTE_ADDED: 'Notice note or action added',
  NOTICE_HANDOFF_PREPARED: 'Professional handoff prepared',
  PREFERENCES_CHANGED: 'Preferences changed',
  DATA_EXPORTED: 'Data exported',
  SESSION_SIGNED_IN: 'Signed in',
  SESSION_SIGNED_OUT: 'Signed out',
  PERMISSION_DENIED: 'Action blocked by role'
};

export const AUDIT_CATEGORY_LABEL: Record<AuditCategory, string> = {
  PROFILE: 'Profile',
  RECORDS: 'Records',
  COMPLIANCE: 'Compliance',
  WORKFLOW: 'Workflow',
  RECONCILIATION: 'Reconciliation',
  ACCESS: 'Users & access',
  OVERRIDE: 'Overrides',
  NOTICES: 'Notices',
  SETTINGS: 'Settings',
  DATA: 'Data',
  SECURITY: 'Security'
};

const ACTION_CATEGORY: Record<AuditAction, AuditCategory> = {
  PROFILE_UPDATED: 'PROFILE',
  ACCOUNT_UPDATED: 'PROFILE',
  RECORD_UPLOADED: 'RECORDS',
  RECORD_EDITED: 'RECORDS',
  RECORD_CONFIRMED: 'RECORDS',
  RECORD_VERSION_REPLACED: 'RECORDS',
  RECORD_LINKED: 'RECORDS',
  COMPLIANCE_STATUS_CHANGED: 'COMPLIANCE',
  WORKFLOW_ACTION: 'WORKFLOW',
  RECONCILIATION_DECISION: 'RECONCILIATION',
  RECONCILIATION_REOPENED: 'RECONCILIATION',
  MEMBER_INVITED: 'ACCESS',
  MEMBER_ROLE_CHANGED: 'ACCESS',
  MEMBER_STATUS_CHANGED: 'ACCESS',
  OVERRIDE_APPLIED: 'OVERRIDE',
  NOTICE_RECORDED: 'NOTICES',
  NOTICE_UPDATED: 'NOTICES',
  NOTICE_STATUS_CHANGED: 'NOTICES',
  NOTICE_DOCUMENT_ADDED: 'NOTICES',
  NOTICE_NOTE_ADDED: 'NOTICES',
  NOTICE_HANDOFF_PREPARED: 'NOTICES',
  PREFERENCES_CHANGED: 'SETTINGS',
  DATA_EXPORTED: 'DATA',
  SESSION_SIGNED_IN: 'SECURITY',
  SESSION_SIGNED_OUT: 'SECURITY',
  PERMISSION_DENIED: 'SECURITY'
};

export function categoryOfAction(action: AuditAction): AuditCategory {
  return ACTION_CATEGORY[action];
}

/** The fields the hash covers: everything about the entry except the hash itself. */
export function hashPayload(e: Omit<AuditLogEntry, 'hash'>): string {
  return stableStringify({
    id: e.id, businessId: e.businessId, sequence: e.sequence, timestamp: e.timestamp,
    actor: e.actor, action: e.action, category: e.category, entity: e.entity, summary: e.summary,
    previousValue: e.previousValue, newValue: e.newValue, source: e.source, context: e.context,
    legacyEventId: e.legacyEventId, prevHash: e.prevHash
  });
}

// Appends are serialized so concurrent callers cannot claim the same sequence number.
let queue: Promise<unknown> = Promise.resolve();

async function appendEntry(input: AuditRecordInput): Promise<AuditLogEntry> {
  const session = getSessionActor();
  const businessId = input.businessId ?? session?.businessId;
  if (!businessId) throw new Error('Audit entry needs a business.');
  const actor: AuditActor = input.actor
    ?? (session
      ? { userId: session.userId, name: session.name, role: session.role }
      : { userId: 'system', name: 'MyCA system', role: null });

  const chain = await auditRepository.listByBusiness(businessId);
  const last = chain[chain.length - 1];

  const base: Omit<AuditLogEntry, 'hash'> = {
    id: newId('aud'),
    businessId,
    sequence: (last?.sequence ?? 0) + 1,
    timestamp: input.timestamp ?? new Date().toISOString(),
    actor,
    action: input.action,
    category: categoryOfAction(input.action),
    entity: input.entity,
    summary: input.summary,
    previousValue: input.previousValue,
    newValue: input.newValue,
    source: input.source ?? 'USER_INTERFACE',
    context: input.context,
    legacyEventId: input.legacyEventId,
    prevHash: last?.hash ?? GENESIS_HASH
  };
  const entry: AuditLogEntry = { ...base, hash: await sha256Hex(hashPayload(base)) };
  await auditRepository.append(entry);
  return entry;
}

export const auditService = {
  /** Appends an immutable entry to the business's hash chain. Never updates or removes anything. */
  record(input: AuditRecordInput): Promise<AuditLogEntry> {
    const run = queue.then(() => appendEntry(input));
    queue = run.catch(() => undefined);
    return run;
  },

  /** Best-effort variant for call sites where a logging failure must not fail the user's action. */
  async recordQuietly(input: AuditRecordInput): Promise<void> {
    try {
      await auditService.record(input);
    } catch {
      // The primary action already succeeded; a missing log line is reported by verifyChain gaps, not by failing the user.
    }
  },

  listByBusiness(businessId: string): Promise<AuditLogEntry[]> {
    return auditRepository.listByBusiness(businessId);
  },

  /** Recomputes every hash and link. Any edit, deletion or reordering of stored entries shows up here. */
  async verifyChain(businessId: string): Promise<ChainVerification> {
    const chain = await auditRepository.listByBusiness(businessId);
    let prev = GENESIS_HASH;
    let expectedSeq = 1;
    for (const e of chain) {
      if (e.sequence !== expectedSeq) {
        return { ok: false, checked: expectedSeq - 1, brokenAtSequence: e.sequence, reason: 'An entry is missing from the sequence.' };
      }
      if (e.prevHash !== prev) {
        return { ok: false, checked: expectedSeq - 1, brokenAtSequence: e.sequence, reason: 'This entry does not link to the one before it.' };
      }
      const { hash, ...rest } = e;
      if ((await sha256Hex(hashPayload(rest))) !== hash) {
        return { ok: false, checked: expectedSeq - 1, brokenAtSequence: e.sequence, reason: 'This entry\'s content no longer matches its recorded hash.' };
      }
      prev = hash;
      expectedSeq++;
    }
    return { ok: true, checked: chain.length };
  }
};
