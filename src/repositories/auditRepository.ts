import type { AuditLogEntry } from '../types';
import type { AuditRepository } from './contracts';
import { readJson, writeJson } from './storage';

const KEY = 'myca_audit_ledger';

/**
 * Append-only by construction: the interface offers no update or delete, and
 * `append` refuses an entry whose sequence does not extend the business's chain.
 */
export const auditRepository: AuditRepository = {
  async listByBusiness(businessId) {
    return readJson<AuditLogEntry[]>(KEY, [])
      .filter(e => e.businessId === businessId)
      .sort((a, b) => a.sequence - b.sequence);
  },
  async append(entry) {
    const all = readJson<AuditLogEntry[]>(KEY, []);
    const last = all.filter(e => e.businessId === entry.businessId).reduce((m, e) => Math.max(m, e.sequence), 0);
    if (entry.sequence !== last + 1) {
      throw new Error(`Audit ledger append rejected: expected sequence ${last + 1}, got ${entry.sequence}.`);
    }
    all.push(entry);
    writeJson(KEY, all);
  }
};

export const AUDIT_STORAGE_KEY = KEY;
