import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createHash } from 'node:crypto';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createLedger, GENESIS_HASH } from '../src/audit/ledger.js';
import { authenticate } from '../src/auth/middleware.js';
import { createAuth } from '../src/auth/routes.js';
import { loadConfig } from '../src/config.js';
import { withContext } from '../src/db.js';
import { createLogger } from '../src/logger.js';
import { registerBusinessRoutes } from '../src/routes/businesses.js';
import { DEMO_PASSWORD, seed } from '../db/seed.js';
import { freshTestDb, testUrls } from './helpers.js';

const KEY = 'd'.repeat(64);
const SHARMA = 'biz_sharma_eng_01';
const APEX = 'biz_apex_cloud_02';
const RAJESH = { userId: 'usr_rajesh_sharma_01', name: 'Rajesh Sharma', role: 'OWNER' as const };
const ledger = createLedger(KEY);

let app: pg.Pool;
let owner: pg.Pool;
let server: Server;
let base: string;

const asRajesh = <T>(fn: (c: pg.PoolClient) => Promise<T>, businessId = SHARMA) => withContext(app, { userId: RAJESH.userId, businessId }, fn);
const add = (summary: string, extra: Record<string, unknown> = {}, businessId = SHARMA) =>
  asRajesh((c) => ledger.append(c, businessId, RAJESH, { action: 'PROFILE_UPDATED', entity: { type: 'BUSINESS', id: businessId, label: 'Co' }, summary, ...extra } as never), businessId);
const verify = (businessId = SHARMA) => asRajesh((c) => ledger.verify(c, businessId), businessId);
const list = (businessId = SHARMA) => asRajesh((c) => ledger.list(c, businessId, { limit: 1000 }), businessId);

async function login(email: string) {
  const res = await fetch(`${base}/api/auth/login`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password: DEMO_PASSWORD }) });
  return res.headers.getSetCookie()[0].split(';')[0];
}
async function get(path: string, cookie: string) {
  const res = await fetch(base + '/api' + path, { headers: { cookie } });
  return { status: res.status, body: await res.json() };
}

beforeAll(async () => {
  await freshTestDb();
  await seed(testUrls().owner, { auditKey: KEY });
  app = new pg.Pool({ connectionString: testUrls().app });
  owner = new pg.Pool({ connectionString: testUrls().owner });
  const config = loadConfig({ DATABASE_URL: testUrls().app, AUDIT_HMAC_KEY: KEY, TOKEN_SECRET: KEY, NODE_ENV: 'test', LOGIN_RATE_MAX: '10000', RATE_LIMIT_MAX: '1000000' });
  const logger = createLogger('silent');
  const auth = createAuth({ pool: app, config, mailer: { async send() {} }, logger });
  server = createApp({
    config, logger, checkDb: async () => {},
    mountApi: (api) => {
      api.use(authenticate(auth.service));
      api.use('/auth', auth.router);
      registerBusinessRoutes(api, app, ledger, config, auth.service);
    },
  }).listen(0);
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(async () => {
  server.close();
  await app.end();
  await owner.end();
});

describe('chain construction', () => {
  it('the seeded demo history is a genuine chain that verifies', async () => {
    const entries = await list();
    expect(entries).toHaveLength(6);
    expect(entries.map((e) => e.sequence)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(entries[0].prevHash).toBe(GENESIS_HASH);
    for (let i = 1; i < entries.length; i++) expect(entries[i].prevHash).toBe(entries[i - 1].hash);
    expect(entries.every((e) => /^[0-9a-f]{64}$/.test(e.hash))).toBe(true);
    expect(await verify()).toEqual({ ok: true, checked: 6 });
  });

  it('the server assigns sequence, previous hash and hash; the caller cannot choose them', async () => {
    const e = await add('First of the test run', { sequence: 999, prevHash: 'x', hash: 'y' });
    expect(e.sequence).toBe(7);
    expect(e.prevHash).toBe((await list())[5].hash);
    expect(e.hash).not.toBe('y');
  });

  it('two businesses have independent chains', async () => {
    const first = await add('Apex entry', {}, APEX).catch((e) => e);
    // Rajesh is only a finance admin there; the database lets members write, the API gates by permission
    expect(first.sequence).toBe(1);
    expect(first.prevHash).toBe(GENESIS_HASH);
    expect(await verify(APEX)).toEqual({ ok: true, checked: 1 });
    expect((await verify()).ok).toBe(true);
  });

  it('null and absent values hash the same, and awkward content survives the round trip', async () => {
    await add('Edge cases ünïcödé 日本語 "quotes" \\ backslash', { previousValue: null, newValue: { nested: { b: 2, a: [1, 2, { z: null }] }, n: 0.1, big: 12345678901, s: '' }, context: undefined });
    await add('With context', { context: 'Records → Upload', legacyEventId: 'leg_1' });
    expect((await verify()).ok).toBe(true);
  });

  it('a transaction that fails leaves no entry and no gap', async () => {
    const before = (await list()).length;
    await expect(
      asRajesh(async (c) => {
        await ledger.append(c, SHARMA, RAJESH, { action: 'PROFILE_UPDATED', entity: { type: 'BUSINESS', id: SHARMA, label: 'Co' }, summary: 'Will be rolled back' });
        throw new Error('the change itself failed');
      }),
    ).rejects.toThrow('the change itself failed');
    expect((await list()).length).toBe(before);
    const next = await add('After the failure');
    expect(next.sequence).toBe(before + 1);
    expect((await verify()).ok).toBe(true);
  });

  it('50 parallel appends get sequences 1..50 with no gaps or duplicates', async () => {
    await withContext(app, { userId: RAJESH.userId, businessId: SHARMA }, async () => undefined);
    // a fresh business, so the expected range is exactly 1..50
    await app.query(`INSERT INTO users (id, email, full_name, password_hash) VALUES ('u_par','par@example.com','Par','x')`);
    await withContext(app, { userId: 'u_par', businessId: 'biz_par' }, async (c) => {
      await c.query(`INSERT INTO businesses (id, legal_name, entity_type, created_by) VALUES ('biz_par','Par Co','LLP','u_par')`);
      await c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ('biz_par','u_par','par@example.com','Par','OWNER','ACTIVE')`);
    });
    const actor = { userId: 'u_par', name: 'Par', role: 'OWNER' as const };
    const results = await Promise.all(
      Array.from({ length: 50 }, (_, i) =>
        withContext(app, { userId: 'u_par', businessId: 'biz_par' }, (c) =>
          ledger.append(c, 'biz_par', actor, { action: 'PROFILE_UPDATED', entity: { type: 'BUSINESS', id: 'biz_par', label: 'Par' }, summary: `parallel ${i}` }))),
    );
    expect(results.map((r) => r.sequence).sort((a, b) => a - b)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
    const check = await withContext(app, { userId: 'u_par', businessId: 'biz_par' }, (c) => ledger.verify(c, 'biz_par'));
    expect(check).toEqual({ ok: true, checked: 50 });
  });
});

describe('append-only enforcement', () => {
  it('the API role cannot UPDATE, DELETE or TRUNCATE (permission denied)', async () => {
    await expect(asRajesh((c) => c.query(`UPDATE audit_log SET summary = 'x'`))).rejects.toThrow(/permission denied/i);
    await expect(asRajesh((c) => c.query(`DELETE FROM audit_log`))).rejects.toThrow(/permission denied/i);
    await expect(app.query(`TRUNCATE audit_log`)).rejects.toThrow(/permission denied/i);
  });

  it('even the table owner is stopped by the trigger', async () => {
    const asOwnerRole = (sql: string) => withContext(owner, { userId: RAJESH.userId, businessId: SHARMA }, (c) => c.query(sql));
    await expect(asOwnerRole(`UPDATE audit_log SET summary = 'x'`)).rejects.toThrow(/append-only/);
    await expect(asOwnerRole(`DELETE FROM audit_log WHERE sequence = 1`)).rejects.toThrow(/append-only/);
    await expect(owner.query(`TRUNCATE audit_log`)).rejects.toThrow(/append-only/);
  });
});

describe('tamper evidence', () => {
  // A privileged attacker has to disable the trigger first; that is the deliberate, visible act the design asks for.
  const tamper = async (sql: string, args: unknown[] = []) => {
    const c = await owner.connect();
    try {
      await c.query('BEGIN');
      await c.query(`SELECT set_config('app.user_id', $1, true), set_config('app.business_id', $2, true)`, [RAJESH.userId, SHARMA]);
      await c.query('ALTER TABLE audit_log DISABLE TRIGGER audit_log_no_change');
      await c.query(sql, args);
      await c.query('ALTER TABLE audit_log ENABLE TRIGGER audit_log_no_change');
      await c.query('COMMIT');
    } catch (e) {
      await c.query('ROLLBACK');
      throw e;
    } finally {
      c.release();
    }
  };
  const row = async (seq: number) => (await list()).find((e) => e.sequence === seq)!;

  it('editing an entry makes verify name that exact entry', async () => {
    const original = (await row(3)).summary;
    await tamper(`UPDATE audit_log SET summary = 'Confirmed nothing at all' WHERE business_id = $1 AND sequence = 3`, [SHARMA]);
    const r = await verify();
    expect(r.ok).toBe(false);
    expect(r.brokenAtSequence).toBe(3);
    expect(r.checked).toBe(2);
    expect(r.reason).toMatch(/no longer matches/);
    await tamper(`UPDATE audit_log SET summary = $2 WHERE business_id = $1 AND sequence = 3`, [SHARMA, original]);
    expect((await verify()).ok).toBe(true);
  });

  it('an attacker who recomputes an ordinary SHA-256 hash is still caught, because the real hash is keyed', async () => {
    const e = await row(4);
    const forgedSummary = 'Recorded nothing';
    const forged = createHash('sha256').update(JSON.stringify({ ...e, summary: forgedSummary })).digest('hex');
    await tamper(`UPDATE audit_log SET summary = $2, hash = $3 WHERE business_id = $1 AND sequence = 4`, [SHARMA, forgedSummary, forged]);
    const r = await verify();
    expect(r).toMatchObject({ ok: false, brokenAtSequence: 4 });
    await tamper(`UPDATE audit_log SET summary = $2, hash = $3 WHERE business_id = $1 AND sequence = 4`, [SHARMA, e.summary, e.hash]);
    expect((await verify()).ok).toBe(true);
  });

  it('deleting an entry from the middle is reported at the gap', async () => {
    const saved = await row(5);
    await tamper(`DELETE FROM audit_log WHERE business_id = $1 AND sequence = 5`, [SHARMA]);
    const r = await verify();
    expect(r).toMatchObject({ ok: false, brokenAtSequence: 6 });
    expect(r.reason).toMatch(/missing/);
    // put it back exactly as it was
    await tamper(
      `INSERT INTO audit_log (id, business_id, sequence, ts, actor_user_id, actor_name, actor_role, action, category, entity_type, entity_id, entity_label, summary, previous_value, new_value, source, context, legacy_event_id, prev_hash, hash)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20)`,
      [saved.id, SHARMA, saved.sequence, saved.timestamp, saved.actor.userId, saved.actor.name, saved.actor.role, saved.action, saved.category, saved.entity.type, saved.entity.id, saved.entity.label,
       saved.summary, saved.previousValue ? JSON.stringify(saved.previousValue) : null, saved.newValue ? JSON.stringify(saved.newValue) : null, saved.source, saved.context ?? null, null, saved.prevHash, saved.hash],
    );
    expect((await verify()).ok).toBe(true);
  });

  it('changing who did it, or when, is caught too', async () => {
    await tamper(`UPDATE audit_log SET actor_name = 'Someone Else' WHERE business_id = $1 AND sequence = 2`, [SHARMA]);
    expect(await verify()).toMatchObject({ ok: false, brokenAtSequence: 2 });
    await tamper(`UPDATE audit_log SET actor_name = 'Rajesh Sharma' WHERE business_id = $1 AND sequence = 2`, [SHARMA]);
    await tamper(`UPDATE audit_log SET ts = ts + interval '1 hour' WHERE business_id = $1 AND sequence = 1`, [SHARMA]);
    expect(await verify()).toMatchObject({ ok: false, brokenAtSequence: 1 });
    await tamper(`UPDATE audit_log SET ts = ts - interval '1 hour' WHERE business_id = $1 AND sequence = 1`, [SHARMA]);
    expect((await verify()).ok).toBe(true);
  });

  it('a chain verified with the wrong key fails at the first entry', async () => {
    const wrong = createLedger('e'.repeat(64));
    const r = await asRajesh((c) => wrong.verify(c, SHARMA));
    expect(r).toMatchObject({ ok: false, brokenAtSequence: 1 });
  });
});

describe('audit API', () => {
  it('is limited to roles with audit.view, and a blocked attempt is itself recorded', async () => {
    const employee = await login('rohan.verma@sharmaeng.in');
    const before = (await list()).length;
    const denied = await get(`/businesses/${SHARMA}/audit`, employee);
    expect(denied.status).toBe(403);
    const after = await list();
    expect(after.length).toBe(before + 1);
    const last = after[after.length - 1];
    expect(last).toMatchObject({ action: 'PERMISSION_DENIED', category: 'SECURITY', source: 'SYSTEM' });
    expect(last.actor.name).toBe('Rohan Verma');
    expect((await verify()).ok).toBe(true);
    const owner1 = await login('rajesh.sharma@sharmaeng.in');
    expect((await get(`/businesses/${SHARMA}/audit`, owner1)).status).toBe(200);
    expect((await get(`/businesses/${SHARMA}/audit`, await login('kavita.menon@sharmaeng.in'))).status).toBe(200);
  });

  it('lists entries oldest first with filters, and verifies the chain on request', async () => {
    const cookie = await login('rajesh.sharma@sharmaeng.in');
    const all = (await get(`/businesses/${SHARMA}/audit`, cookie)).body.data;
    expect(all.map((e: { sequence: number }) => e.sequence)).toEqual([...all.map((e: { sequence: number }) => e.sequence)].sort((a, b) => a - b));
    expect((await get(`/businesses/${SHARMA}/audit?category=NOTICES`, cookie)).body.data.every((e: { category: string }) => e.category === 'NOTICES')).toBe(true);
    expect((await get(`/businesses/${SHARMA}/audit?q=${encodeURIComponent('closing balance')}`, cookie)).body.data.length).toBeGreaterThan(0);
    expect((await get(`/businesses/${SHARMA}/audit?actor=nobody-by-this-name`, cookie)).body.data).toEqual([]);
    expect((await get(`/businesses/${SHARMA}/audit?afterSequence=5&limit=2`, cookie)).body.data.map((e: { sequence: number }) => e.sequence)).toEqual([6, 7]);
    expect((await get(`/businesses/${SHARMA}/audit?category=BOGUS`, cookie)).status).toBe(422);
    expect((await get(`/businesses/${SHARMA}/audit?q=${encodeURIComponent("100%_' OR 1=1 --")}`, cookie)).status).toBe(200);
    const v = (await get(`/businesses/${SHARMA}/audit/verify`, cookie)).body.data;
    expect(v.ok).toBe(true);
    expect(v.checked).toBe(all.length);
  });

  it("another business's ledger is out of reach", async () => {
    const meera = await login('owner@apexcloud.example');
    expect((await get(`/businesses/${SHARMA}/audit`, meera)).status).toBe(404);
    expect((await get(`/businesses/${SHARMA}/audit/verify`, meera)).status).toBe(404);
    const apexEntries = (await get(`/businesses/${APEX}/audit`, meera)).body.data;
    expect(JSON.stringify(apexEntries)).not.toContain('Rajesh Sharma signed in');
  });
});
