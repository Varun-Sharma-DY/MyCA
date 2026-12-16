/**
 * Business Records data-access boundary.
 *
 * recordsService.ts previously read/wrote localStorage directly with its own
 * copy of these helpers — moved here verbatim (same storage keys, so existing
 * persisted data keeps working) so that recordsService, like every other
 * service, only ever talks to a repository rather than a storage mechanism.
 */

export const RECORDS_STORAGE_KEYS = {
  RECORDS: 'myca_business_records',
  TRANSACTIONS: 'myca_record_transactions',
  RECONCILIATIONS: 'myca_reconciliation_streams',
  SCHEDULE: 'myca_record_schedule',
  AUDIT: 'myca_record_audit_events'
} as const;

function getStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item);
  } catch {
    return fallback;
  }
}

function setStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or SSR
  }
}

export const recordsRepository = {
  STORAGE_KEYS: RECORDS_STORAGE_KEYS,
  getStorage,
  setStorage
};
