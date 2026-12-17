/**
 * In-memory copy of the last result of each read, so a page can render
 * complete the moment it is shown and then refresh quietly. Holds nothing
 * across reloads, is keyed by business, and is cleared on sign-out.
 */
const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<void>>();
let generation = 0;

export const cacheKeys = {
  activities: (businessId: string) => `activities:${businessId}`,
  records: (businessId: string) => `records:${businessId}`,
  transactions: (businessId: string) => `transactions:${businessId}`,
  reconciliations: (businessId: string) => `reconciliations:${businessId}`,
  schedule: (businessId: string) => `schedule:${businessId}`,
  auditEvents: (businessId: string) => `audit-events:${businessId}`,
  deadlines: (businessId: string) => `deadlines:${businessId}`,
  notices: (businessId: string) => `notices:${businessId}`,
  intelligence: (businessId: string) => `intelligence:${businessId}`,
  discrepancies: (businessId: string) => `discrepancies:${businessId}`,
  connections: (businessId: string) => `connections:${businessId}`,
  history: (businessId: string) => `history:${businessId}`,
  members: (businessId: string) => `members:${businessId}`
};

export const resourceCache = {
  get<T>(key: string): T | undefined {
    return cache.get(key) as T | undefined;
  },
  has(key: string): boolean {
    return cache.has(key);
  },
  set(key: string, value: unknown): void {
    cache.set(key, value);
  },
  clear(): void {
    generation++;
    cache.clear();
    inflight.clear();
  }
};

/** Loads a value ahead of time. Failures are ignored: the page will load it itself. */
export function prefetch<T>(key: string, loader: () => Promise<T>): Promise<void> {
  if (cache.has(key)) return Promise.resolve();
  const running = inflight.get(key);
  if (running) return running;
  const startedIn = generation;
  const p = Promise.resolve()
    .then(loader)
    .then(value => {
      // A sign-out or reset while loading must not repopulate the cache.
      if (startedIn === generation) cache.set(key, value);
    })
    .catch(() => undefined)
    .finally(() => { inflight.delete(key); });
  inflight.set(key, p);
  return p;
}
