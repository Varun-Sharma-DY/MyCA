import { createHmac, randomUUID } from 'node:crypto';
import type pg from 'pg';
import type { AuditAction, AuditActor, AuditCategory, AuditLogEntry, AuditRecordInput, ChainVerification } from '../../../src/types/audit.js';
import { stableStringify } from '../../../src/utils/hash.js';

export const GENESIS_HASH = '0'.repeat(64);

/** Same action → category map as the client (src/services/auditService.ts). */
const ACTION_CATEGORY: Record<AuditAction, AuditCategory> = {
  PROFILE_UPDATED: 'PROFILE', ACCOUNT_UPDATED: 'PROFILE',
  RECORD_UPLOADED: 'RECORDS', RECORD_EDITED: 'RECORDS', RECORD_CONFIRMED: 'RECORDS', RECORD_VERSION_REPLACED: 'RECORDS', RECORD_LINKED: 'RECORDS',
  COMPLIANCE_STATUS_CHANGED: 'COMPLIANCE', WORKFLOW_ACTION: 'WORKFLOW',
  RECONCILIATION_DECISION: 'RECONCILIATION', RECONCILIATION_REOPENED: 'RECONCILIATION',
  MEMBER_INVITED: 'ACCESS', MEMBER_ROLE_CHANGED: 'ACCESS', MEMBER_STATUS_CHANGED: 'ACCESS',
  OVERRIDE_APPLIED: 'OVERRIDE',
  NOTICE_RECORDED: 'NOTICES', NOTICE_UPDATED: 'NOTICES', NOTICE_STATUS_CHANGED: 'NOTICES', NOTICE_DOCUMENT_ADDED: 'NOTICES', NOTICE_NOTE_ADDED: 'NOTICES', NOTICE_HANDOFF_PREPARED: 'NOTICES',
  PREFERENCES_CHANGED: 'SETTINGS', DATA_EXPORTED: 'DATA',
  SESSION_SIGNED_IN: 'SECURITY', SESSION_SIGNED_OUT: 'SECURITY', PERMISSION_DENIED: 'SECURITY',
};

export const categoryOfAction = (a: AuditAction): AuditCategory => ACTION_CATEGORY[a];
export const isAuditAction = (a: string): a is AuditAction => Object.prototype.hasOwnProperty.call(ACTION_CATEGORY, a);

/** null and undefined mean the same thing (absent) so a value read back from the database hashes as it did when written. */
const absent = <T>(v: T | null | undefined): T | undefined => (v === null ? undefined : v);

function payload(e: Omit<AuditLogEntry, 'hash'>): string {
  return stableStringify({
    id: e.id, businessId: e.businessId, sequence: e.sequence, timestamp: e.timestamp,
    actor: { userId: e.actor.userId, name: e.actor.name, role: absent(e.actor.role) },
    action: e.action, category: e.category, entity: e.entity, summary: e.summary,
    previousValue: absent(e.previousValue), newValue: absent(e.newValue), source: e.source,
    context: absent(e.context), legacyEventId: absent(e.legacyEventId), prevHash: e.prevHash,
  });
}

const escapeLike = (v: string) => v.split('\\').join('\\\\').split('%').join('\\%').split('_').join('\\_');

export interface AuditFilter {
  category?: AuditCategory;
  actor?: string;
  q?: string;
  from?: string;
  to?: string;
  afterSequence?: number;
  limit?: number;
}

const COLUMNS = `id, business_id, sequence, ts, actor_user_id, actor_name, actor_role, action, category, entity_type, entity_id, entity_label,
  summary, previous_value, new_value, source, context, legacy_event_id, prev_hash, hash`;

function fromRow(r: Record<string, any>): AuditLogEntry {
  return {
    id: r.id,
    businessId: r.business_id,
    sequence: r.sequence,
    timestamp: r.ts.toISOString(),
    actor: { userId: r.actor_user_id ?? 'system', name: r.actor_name, role: r.actor_role ?? null },
    action: r.action,
    category: r.category,
    entity: { type: r.entity_type, id: r.entity_id, label: r.entity_label },
    summary: r.summary,
    ...(r.previous_value !== null ? { previousValue: r.previous_value } : {}),
    ...(r.new_value !== null ? { newValue: r.new_value } : {}),
    source: r.source,
    ...(r.context !== null ? { context: r.context } : {}),
    ...(r.legacy_event_id !== null ? { legacyEventId: r.legacy_event_id } : {}),
    prevHash: r.prev_hash,
    hash: r.hash,
  };
}

/**
 * Server-side tamper-evident ledger. Differences from the browser version, which exists only for DEMO mode:
 *  - the server assigns sequence, previous hash and hash, inside the caller's transaction, under a per-business lock;
 *  - the hash is a keyed HMAC-SHA256, so someone who can write to the database but does not hold the key cannot
 *    recompute a valid chain after editing an entry.
 */
export function createLedger(hmacKeyHex: string) {
  const key = Buffer.from(hmacKeyHex, 'hex');
  const sign = (e: Omit<AuditLogEntry, 'hash'>) => createHmac('sha256', key).update(payload(e)).digest('hex');

  async function append(c: pg.PoolClient, businessId: string, actor: AuditActor, input: AuditRecordInput): Promise<AuditLogEntry> {
    // Serialises appenders for this business until the surrounding transaction ends, so two requests can never claim one sequence number.
    await c.query(`SELECT pg_advisory_xact_lock(hashtextextended($1, 0))`, [`audit:${businessId}`]);
    const last = (await c.query(`SELECT sequence, hash FROM audit_log WHERE business_id = $1 ORDER BY sequence DESC LIMIT 1`, [businessId])).rows[0];
    const base: Omit<AuditLogEntry, 'hash'> = {
      id: `aud_${randomUUID()}`,
      businessId,
      sequence: (last?.sequence ?? 0) + 1,
      timestamp: input.timestamp ?? new Date().toISOString(),
      actor: input.actor ?? actor,
      action: input.action,
      category: categoryOfAction(input.action),
      entity: input.entity,
      summary: input.summary,
      ...(absent(input.previousValue) !== undefined ? { previousValue: input.previousValue } : {}),
      ...(absent(input.newValue) !== undefined ? { newValue: input.newValue } : {}),
      source: input.source ?? 'USER_INTERFACE',
      ...(input.context ? { context: input.context } : {}),
      ...(input.legacyEventId ? { legacyEventId: input.legacyEventId } : {}),
      prevHash: last?.hash ?? GENESIS_HASH,
    };
    const entry: AuditLogEntry = { ...base, hash: sign(base) };
    await c.query(
      `INSERT INTO audit_log (id, business_id, sequence, ts, actor_user_id, actor_name, actor_role, action, category, entity_type, entity_id, entity_label,
                              summary, previous_value, new_value, source, context, legacy_event_id, prev_hash, hash)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20)`,
      [entry.id, businessId, entry.sequence, entry.timestamp, entry.actor.userId === 'system' ? null : entry.actor.userId, entry.actor.name, entry.actor.role ?? null,
       entry.action, entry.category, entry.entity.type, entry.entity.id, entry.entity.label, entry.summary,
       entry.previousValue === undefined ? null : JSON.stringify(entry.previousValue), entry.newValue === undefined ? null : JSON.stringify(entry.newValue),
       entry.source, entry.context ?? null, entry.legacyEventId ?? null, entry.prevHash, entry.hash],
    );
    return entry;
  }

  async function list(c: pg.PoolClient, businessId: string, f: AuditFilter = {}): Promise<AuditLogEntry[]> {
    const where = ['business_id = $1'];
    const args: unknown[] = [businessId];
    const add = (sql: string, v: unknown) => { args.push(v); where.push(sql.replace('?', `$${args.length}`)); };
    if (f.category) add('category = ?', f.category);
    if (f.actor) add('actor_name ILIKE ?', `%${escapeLike(f.actor)}%`);
    if (f.q) {
      args.push(`%${escapeLike(f.q)}%`);
      where.push(`(summary ILIKE $${args.length} OR entity_label ILIKE $${args.length})`);
    }
    if (f.from) add('ts >= ?', f.from);
    if (f.to) add('ts <= ?', f.to);
    if (f.afterSequence) add('sequence > ?', f.afterSequence);
    args.push(Math.min(Math.max(f.limit ?? 500, 1), 1000));
    const rows = (await c.query(`SELECT ${COLUMNS} FROM audit_log WHERE ${where.join(' AND ')} ORDER BY sequence ASC LIMIT $${args.length}`, args)).rows;
    return rows.map(fromRow);
  }

  /** Recomputes every link and every keyed hash, in batches. Reports the first entry that fails. */
  async function verify(c: pg.PoolClient, businessId: string): Promise<ChainVerification> {
    let prev = GENESIS_HASH;
    let expected = 1;
    let after = 0;
    for (;;) {
      const batch = (await c.query(`SELECT ${COLUMNS} FROM audit_log WHERE business_id = $1 AND sequence > $2 ORDER BY sequence ASC LIMIT 1000`, [businessId, after])).rows.map(fromRow);
      if (batch.length === 0) return { ok: true, checked: expected - 1 };
      for (const e of batch) {
        if (e.sequence !== expected) return { ok: false, checked: expected - 1, brokenAtSequence: e.sequence, reason: 'An entry is missing from the sequence.' };
        if (e.prevHash !== prev) return { ok: false, checked: expected - 1, brokenAtSequence: e.sequence, reason: 'This entry does not link to the one before it.' };
        const { hash, ...rest } = e;
        if (sign(rest) !== hash) return { ok: false, checked: expected - 1, brokenAtSequence: e.sequence, reason: "This entry's content no longer matches its recorded hash." };
        prev = hash;
        expected++;
        after = e.sequence;
      }
    }
  }

  return { append, list, verify };
}

export type Ledger = ReturnType<typeof createLedger>;
