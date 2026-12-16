import type { RecentItem } from '../types';
import { readJson, writeJson } from './storage';

/**
 * Recently opened entities and recent search terms, per user and business.
 * Stored locally on this device only; nothing is sent anywhere. Entries are
 * plain references (ids and display labels) to records the user already
 * opened with their own permissions.
 */
const KEY = 'myca_recent_activity';
const MAX_ITEMS = 6;
const MAX_QUERIES = 5;

interface Bucket {
  items: RecentItem[];
  queries: string[];
}

type Store = Record<string, Bucket>;

const bucketKey = (userId: string | undefined, businessId: string | undefined) => `${userId ?? 'anon'}::${businessId ?? 'none'}`;

function read(key: string): Bucket {
  return readJson<Store>(KEY, {})[key] ?? { items: [], queries: [] };
}

function write(key: string, bucket: Bucket): void {
  const store = readJson<Store>(KEY, {});
  store[key] = bucket;
  writeJson(KEY, store);
}

export const recentRepository = {
  get(userId: string | undefined, businessId: string | undefined): Bucket {
    return read(bucketKey(userId, businessId));
  },

  recordItem(userId: string | undefined, businessId: string | undefined, item: Omit<RecentItem, 'openedAt'>): void {
    const key = bucketKey(userId, businessId);
    const bucket = read(key);
    const items = [{ ...item, openedAt: new Date().toISOString() }, ...bucket.items.filter(i => i.id !== item.id)].slice(0, MAX_ITEMS);
    write(key, { ...bucket, items });
  },

  recordQuery(userId: string | undefined, businessId: string | undefined, query: string): void {
    const q = query.trim();
    if (q.length < 2) return;
    const key = bucketKey(userId, businessId);
    const bucket = read(key);
    const queries = [q, ...bucket.queries.filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, MAX_QUERIES);
    write(key, { ...bucket, queries });
  },

  clear(userId: string | undefined, businessId: string | undefined): void {
    write(bucketKey(userId, businessId), { items: [], queries: [] });
  }
};
