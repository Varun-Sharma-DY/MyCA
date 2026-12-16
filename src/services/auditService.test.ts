import { describe, it, expect, beforeEach } from 'vitest';
import { auditService, GENESIS_HASH } from './auditService';
import { AUDIT_STORAGE_KEY, auditRepository } from '../repositories/auditRepository';
import { setSessionActor } from './sessionActor';
import { installStorageStub } from '../test/storageStub';
import { stableStringify } from '../utils/hash';
import type { AuditLogEntry } from '../types';

const store = installStorageStub();
const BIZ = 'biz_test';

const input = (summary: string) => ({
  businessId: BIZ,
  action: 'PROFILE_UPDATED' as const,
  entity: { type: 'BUSINESS' as const, id: BIZ, label: 'Test Co' },
  summary,
  previousValue: { phone: 'old' },
  newValue: { phone: 'new' }
});

beforeEach(() => {
  store.clear();
  setSessionActor({ userId: 'u1', name: 'Asha', role: 'OWNER', businessId: BIZ });
});

describe('audit ledger', () => {
  it('links entries into a hash chain starting from the genesis hash', async () => {
    const a = await auditService.record(input('one'));
    const b = await auditService.record(input('two'));
    expect(a.sequence).toBe(1);
    expect(a.prevHash).toBe(GENESIS_HASH);
    expect(b.sequence).toBe(2);
    expect(b.prevHash).toBe(a.hash);
    expect(a.hash).not.toBe(b.hash);
  });

  it('records who, what, where, and the previous and new values', async () => {
    const e = await auditService.record(input('changed phone'));
    expect(e.actor).toMatchObject({ name: 'Asha', role: 'OWNER' });
    expect(e.category).toBe('PROFILE');
    expect(e.entity.label).toBe('Test Co');
    expect(e.previousValue).toEqual({ phone: 'old' });
    expect(e.newValue).toEqual({ phone: 'new' });
    expect(new Date(e.timestamp).getTime()).not.toBeNaN();
  });

  it('verifies an untouched chain', async () => {
    for (const s of ['a', 'b', 'c']) await auditService.record(input(s));
    expect(await auditService.verifyChain(BIZ)).toEqual({ ok: true, checked: 3 });
  });

  it('detects an edited entry', async () => {
    for (const s of ['a', 'b', 'c']) await auditService.record(input(s));
    const all: AuditLogEntry[] = JSON.parse(store.raw.get(AUDIT_STORAGE_KEY)!);
    all[1].newValue = { phone: 'tampered' };
    store.raw.set(AUDIT_STORAGE_KEY, JSON.stringify(all));
    const result = await auditService.verifyChain(BIZ);
    expect(result.ok).toBe(false);
    expect(result.brokenAtSequence).toBe(2);
  });

  it('detects a deleted entry', async () => {
    for (const s of ['a', 'b', 'c']) await auditService.record(input(s));
    const all: AuditLogEntry[] = JSON.parse(store.raw.get(AUDIT_STORAGE_KEY)!);
    store.raw.set(AUDIT_STORAGE_KEY, JSON.stringify(all.filter(e => e.sequence !== 2)));
    const result = await auditService.verifyChain(BIZ);
    expect(result.ok).toBe(false);
    expect(result.brokenAtSequence).toBe(3);
  });

  it('gives concurrent writers distinct, consecutive sequence numbers', async () => {
    await Promise.all(['a', 'b', 'c', 'd', 'e'].map(s => auditService.record(input(s))));
    const chain = await auditService.listByBusiness(BIZ);
    expect(chain.map(e => e.sequence)).toEqual([1, 2, 3, 4, 5]);
    expect((await auditService.verifyChain(BIZ)).ok).toBe(true);
  });

  it('keeps businesses on separate chains', async () => {
    await auditService.record(input('mine'));
    await auditService.record({ ...input('theirs'), businessId: 'biz_other' });
    expect((await auditService.listByBusiness('biz_other'))[0].sequence).toBe(1);
    expect((await auditService.verifyChain(BIZ)).ok).toBe(true);
  });

  it('refuses an append that does not extend the chain', async () => {
    const e = await auditService.record(input('a'));
    await expect(auditRepository.append({ ...e, id: 'dup', sequence: 1 })).rejects.toThrow(/sequence/);
  });

  it('exposes no way to update or delete entries', () => {
    expect(Object.keys(auditRepository).sort()).toEqual(['append', 'listByBusiness']);
  });

  it('falls back to a system actor when nobody is signed in', async () => {
    setSessionActor(null);
    const e = await auditService.record(input('system'));
    expect(e.actor.name).toBe('MyCA system');
  });
});

describe('stableStringify', () => {
  it('is independent of key order', () => {
    expect(stableStringify({ a: 1, b: { c: 2, d: 3 } })).toBe(stableStringify({ b: { d: 3, c: 2 }, a: 1 }));
  });
});
