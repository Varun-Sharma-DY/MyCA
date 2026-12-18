import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createLedger, type Ledger } from '../src/audit/ledger.js';
import { authenticate } from '../src/auth/middleware.js';
import { createAuth } from '../src/auth/routes.js';
import { loadConfig } from '../src/config.js';
import { withContext } from '../src/db.js';
import { createLogger } from '../src/logger.js';
import { registerBusinessRoutes } from '../src/routes/businesses.js';
import { registerOnboardingRoutes } from '../src/routes/onboarding.js';
import { DEMO_PASSWORD, seed } from '../db/seed.js';
import { freshTestDb, testUrls } from './helpers.js';

const KEY = 'f'.repeat(64);
const SHARMA = 'biz_sharma_eng_01';
const ASHA_PW = 'a sturdy passphrase 4';
const realLedger = createLedger(KEY);
let app: pg.Pool;
let owner: pg.Pool;
const servers: Server[] = [];

function boot(ledger: Ledger = realLedger) {
  const config = loadConfig({ DATABASE_URL: testUrls().app, AUDIT_HMAC_KEY: KEY, TOKEN_SECRET: KEY, NODE_ENV: 'test', LOGIN_RATE_MAX: '10000', RATE_LIMIT_MAX: '1000000' });
  const logger = createLogger('silent');
  const auth = createAuth({ pool: app, config, mailer: { async send() {} }, logger });
  const server = createApp({
    config, logger, checkDb: async () => {},
    mountApi: (api) => {
      api.use(authenticate(auth.service));
      api.use('/auth', auth.router);
      registerBusinessRoutes(api, app, ledger, config, auth.service);
      registerOnboardingRoutes(api, app, ledger, auth.service);
    },
  }).listen(0);
  servers.push(server);
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

function client(base: string) {
  let cookie = '';
  const call = async (method: string, path: string, body?: unknown) => {
    const res = await fetch(base + '/api' + path, {
      method, headers: { ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...(cookie ? { cookie } : {}) },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const sc = res.headers.getSetCookie()[0];
    if (sc) cookie = sc.split(';')[0];
    return { status: res.status, body: await res.json().catch(() => null) };
  };
  const login = (email: string, password = DEMO_PASSWORD) => call('POST', '/auth/login', { email, password });
  return { call, login };
}

const asRajesh = <T>(fn: (c: pg.PoolClient) => Promise<T>, businessId = SHARMA) => withContext(app, { userId: 'usr_rajesh_sharma_01', businessId }, fn);
const ledgerCount = (businessId = SHARMA) => asRajesh(async (c) => (await c.query(`SELECT count(*)::int n FROM audit_log WHERE business_id = $1`, [businessId])).rows[0].n as number, businessId);

let base: string;
beforeAll(async () => {
  await freshTestDb();
  await seed(testUrls().owner, { auditKey: KEY });
  app = new pg.Pool({ connectionString: testUrls().app });
  owner = new pg.Pool({ connectionString: testUrls().owner });
  base = boot();
});
afterAll(async () => {
  servers.forEach((s) => s.close());
  await app.end();
  await owner.end();
});

const validDraft = (over: Record<string, unknown> = {}) => ({
  entityType: 'PRIVATE_LIMITED', currentStep: 5,
  businessProfile: { legalName: 'Asha Textiles Private Limited', tradeName: 'Asha Textiles', entityType: 'PRIVATE_LIMITED', establishmentMonth: '4', establishmentYear: '2021', state: 'Gujarat', city: 'Surat', industry: 'Textiles', businessType: 'MANUFACTURING', primaryProductsServices: 'Woven fabric' },
  identifiers: { pan: 'AABCA1234F', gstin: '24AABCA1234F1Z5', tan: 'SRTA12345B', isGstRegistered: true },
  financialScale: { turnoverRange: '1CR_TO_5CR', employeeRange: '6-20', hasExports: true, hasImports: false },
  accountingProfile: { usesAccountingSoftware: true, softwareName: 'TallyPrime' },
  ...over,
});

describe('onboarding and business creation', () => {
  it('saves and returns a draft for the signed-in user only; completing it creates the business, its owner and a ledger entry', async () => {
    const a = client(base);
    await a.call('POST', '/auth/register', { fullName: 'Asha Rao', email: 'asha@example.com', password: ASHA_PW });
    expect((await a.call('GET', '/onboarding/draft')).body.data).toBeNull();
    expect((await a.call('PUT', '/onboarding/draft', validDraft())).status).toBe(200);
    const got = (await a.call('GET', '/onboarding/draft')).body.data;
    expect(got.businessProfile.legalName).toBe('Asha Textiles Private Limited');
    expect(got.userId).toBeTruthy();
    const b = client(base);
    await b.login('rohan.verma@sharmaeng.in');
    expect((await b.call('GET', '/onboarding/draft')).body.data).toBeNull(); // someone else's draft is not visible

    const done = await a.call('POST', '/onboarding/complete', validDraft());
    expect(done.status).toBe(201);
    const biz = done.body.data.business;
    expect(biz).toMatchObject({ legalName: 'Asha Textiles Private Limited', entityType: 'PRIVATE_LIMITED', registrations: { pan: 'AABCA1234F', gstin: '24AABCA1234F1Z5' } });
    expect(biz.financialProfile.turnoverRange).toBe('1_5CR_TO_5CR'); // the wizard's legacy value is mapped, not rejected
    expect(biz.profileCompletionPercentage).toBeGreaterThan(60);
    expect(done.body.data.user).toMatchObject({ onboardingCompleted: true, currentBusinessId: biz.id, businessRoles: [{ businessId: biz.id, role: 'OWNER' }] });
    expect((await a.call('GET', '/onboarding/draft')).body.data).toBeNull(); // draft cleaned up
    const log = (await a.call('GET', `/businesses/${biz.id}/audit`)).body.data;
    expect(log).toHaveLength(1);
    expect(log[0]).toMatchObject({ action: 'PROFILE_UPDATED', sequence: 1 });
    expect((await a.call('GET', `/businesses/${biz.id}/audit/verify`)).body.data).toEqual({ ok: true, checked: 1 });
  });

  it('never invents identifiers: a missing or malformed PAN is an error, not a placeholder', async () => {
    const a = client(base);
    await a.login('kavita.menon@sharmaeng.in');
    const noPan = await a.call('POST', '/onboarding/complete', validDraft({ identifiers: { isGstRegistered: false } }));
    expect(noPan.status).toBe(422);
    expect(noPan.body.fieldErrors.pan).toBeTruthy();
    const badPan = await a.call('POST', '/onboarding/complete', validDraft({ identifiers: { pan: 'NOT-A-PAN' } }));
    expect(badPan.status).toBe(422);
    expect((await a.call('POST', '/onboarding/complete', validDraft({ businessProfile: { legalName: '' } }))).body.fieldErrors.legalName).toBeTruthy();
    expect((await a.call('POST', '/onboarding/complete', validDraft({ identifiers: { pan: 'AABCA1234F', gstin: '123' } }))).body.fieldErrors.gstin).toBeTruthy();
    const salaried = await a.call('POST', '/onboarding/complete', { entityType: 'SALARIED_INDIVIDUAL', currentStep: 3, salariedProfile: { fullName: 'Kavita Menon', pan: 'BCDPM4321K', state: 'Maharashtra', city: 'Pune', employerName: 'Acme' } });
    expect(salaried.status).toBe(201);
    expect(salaried.body.data.business.entityType).toBe('SOLE_PROPRIETORSHIP');
    expect(salaried.body.data.business.registrations).toEqual({ pan: 'BCDPM4321K' });
  });

  it('POST /businesses validates the payload and signs the creator up as owner', async () => {
    const a = client(base);
    await a.login('rohan.verma@sharmaeng.in');
    const bad = await a.call('POST', '/businesses', { legalName: 'X' });
    expect(bad.status).toBe(422);
    const ok = await a.call('POST', '/businesses', {
      legalName: 'Rohan Traders', tradeName: '', entityType: 'SOLE_PROPRIETORSHIP', registrations: { pan: 'abcde1234f' },
      operations: { state: 'Delhi', registeredAddress: '1 Market Road', industry: 'Retail', natureOfBusiness: 'TRADING' },
      financialProfile: { turnoverRange: 'BELOW_20L', approxAnnualTurnoverInr: 500000, employeeCount: 0, monthlyPayrollInr: 0, financialYear: '2024-2025' },
    });
    expect(ok.status).toBe(201);
    expect(ok.body.data.registrations.pan).toBe('ABCDE1234F'); // normalised
    expect((await a.call('GET', '/businesses')).body.data.map((b: { legalName: string }) => b.legalName).sort()).toEqual(['Rohan Traders', 'Sharma Engineering Private Limited']);
    // being an Employee at Sharma gives no rights there because of owning this one
    expect((await a.call('GET', `/businesses/${SHARMA}/members`)).status).toBe(403);
  });
});

describe('business profile', () => {
  it('only roles with business.edit_profile can change it; the ledger records field names, never values', async () => {
    const emp = client(base);
    await emp.login('rohan.verma@sharmaeng.in');
    expect((await emp.call('PATCH', `/businesses/${SHARMA}`, { tradeName: 'Hacked' })).status).toBe(403);
    const fin = client(base);
    await fin.login('kavita.menon@sharmaeng.in');
    expect((await fin.call('PATCH', `/businesses/${SHARMA}`, { tradeName: 'Hacked' })).status).toBe(403); // finance admins lack it too

    const o = client(base);
    await o.login('rajesh.sharma@sharmaeng.in');
    const before = await ledgerCount();
    const r = await o.call('PATCH', `/businesses/${SHARMA}`, { tradeName: 'Sharma Precision', registrations: { gstin: '27AAACS8921K1Z4' }, operations: { operatingCities: ['Pune', 'Nashik'] } });
    expect(r.status).toBe(200);
    expect(r.body.data.tradeName).toBe('Sharma Precision');
    expect(r.body.data.registrations.pan).toBe('AAACS8921K'); // untouched keys survive the merge
    expect(r.body.data.operations.state).toBe('Maharashtra');
    expect(await ledgerCount()).toBe(before + 1);
    const entry = (await o.call('GET', `/businesses/${SHARMA}/audit?limit=1000`)).body.data.at(-1);
    expect(entry.action).toBe('PROFILE_UPDATED');
    expect(entry.newValue.fields).toEqual(['tradeName', 'registrations.gstin', 'operations.operatingCities']);
    expect(r.body.data.operations.hasExportActivity).toBeDefined();
    expect(JSON.stringify(entry)).not.toContain('27AAACS8921K1Z4');
  });

  it('rejects invalid values and anything that would leave an invalid profile, without writing', async () => {
    const o = client(base);
    await o.login('rajesh.sharma@sharmaeng.in');
    const before = await ledgerCount();
    expect((await o.call('PATCH', `/businesses/${SHARMA}`, {})).status).toBe(422);
    expect((await o.call('PATCH', `/businesses/${SHARMA}`, { registrations: { pan: 'BAD' } })).status).toBe(422);
    expect((await o.call('PATCH', `/businesses/${SHARMA}`, { financialProfile: { employeeCount: -4 } })).status).toBe(422);
    expect((await o.call('PATCH', `/businesses/${SHARMA}`, { entityType: 'NOT_A_TYPE' })).status).toBe(422);
    expect(await ledgerCount()).toBe(before);
  });
});

describe('obligations, completion and calendar', () => {
  let ownerClient: ReturnType<typeof client>;
  let ashaBiz: string;
  beforeAll(async () => {
    ownerClient = client(base);
    await ownerClient.login('rajesh.sharma@sharmaeng.in');
    const a = client(base);
    await a.login('asha@example.com', ASHA_PW);
    ashaBiz = (await a.call('GET', '/businesses')).body.data[0].id;
  });

  it('lists the seeded obligations with days remaining computed, and derived calendar entries', async () => {
    const list = (await ownerClient.call('GET', `/businesses/${SHARMA}/compliances`)).body.data;
    expect(list.length).toBe(16);
    const g = list.find((x: { id: string }) => x.id === 'cmp_gstr1_current');
    expect(g.workflowSteps.length).toBeGreaterThan(3);
    expect(typeof g.daysRemaining).toBe('number');
    expect(['OVERDUE', 'DUE_SOON', 'UPCOMING']).toContain(g.status); // derived from today's date, not frozen
    const cal = (await ownerClient.call('GET', `/businesses/${SHARMA}/calendar`)).body.data;
    expect(cal.length).toBeGreaterThan(5);
    expect(cal.every((x: { dueDate: string }) => /^\d{4}-\d{2}-\d{2}$/.test(x.dueDate))).toBe(true);
    expect((await ownerClient.call('GET', `/businesses/${SHARMA}/compliances/nope`)).status).toBe(404);
  });

  it('creates a starter obligations list once, only for the business profile, and only for editors', async () => {
    const a = client(base);
    await a.login('asha@example.com', ASHA_PW);
    expect((await a.call('GET', `/businesses/${ashaBiz}/compliances`)).body.data).toEqual([]);
    const made = await a.call('POST', `/businesses/${ashaBiz}/compliances/starter-set`, {});
    expect(made.status).toBe(201);
    const items = (await a.call('GET', `/businesses/${ashaBiz}/compliances`)).body.data;
    expect(items.length).toBe(made.body.data.created);
    expect(items.some((x: { category: string }) => x.category === 'GST')).toBe(true); // she gave a GSTIN
    expect(items.some((x: { category: string }) => x.category === 'MCA')).toBe(true); // company
    expect(items.every((x: { id: string; businessId: string }) => x.id.startsWith('cmp_') && x.businessId === ashaBiz)).toBe(true);
    expect((await a.call('POST', `/businesses/${ashaBiz}/compliances/starter-set`, {})).status).toBe(409);
    expect((await a.call('GET', `/businesses/${ashaBiz}`)).body.data.complianceHealthScore).toBeGreaterThan(0);
    expect((await a.call('GET', `/businesses/${ashaBiz}/audit`)).body.data.at(-1).summary).toMatch(/starter obligations/);
    expect((await ownerClient.call('GET', `/businesses/${ashaBiz}/compliances`)).status).toBe(404); // another tenant
  });

  const good = { filingDate: '2025-05-01', acknowledgementNumber: 'ARN-AA270525000123', attestation: 'I filed this return on the GST portal myself.' };

  it('recording a completion needs a reference and the user\'s own attestation, and refuses bad input without writing', async () => {
    const before = await ledgerCount();
    const url = `/businesses/${SHARMA}/compliances/cmp_gstr1_current/completion`;
    expect((await ownerClient.call('POST', url, { ...good, acknowledgementNumber: '' })).body.fieldErrors.acknowledgementNumber).toBeTruthy();
    expect((await ownerClient.call('POST', url, { ...good, attestation: 'ok' })).body.fieldErrors.attestation).toBeTruthy();
    expect((await ownerClient.call('POST', url, { ...good, filingDate: '2999-01-01' })).body.fieldErrors.filingDate).toMatch(/future/);
    expect((await ownerClient.call('POST', url, { ...good, supportingDocumentIds: ['rec_does_not_exist'] })).body.fieldErrors.supportingDocumentIds).toBeTruthy();
    expect((await ownerClient.call('POST', `/businesses/${SHARMA}/compliances/nope/completion`, good)).status).toBe(404);
    expect(await ledgerCount()).toBe(before);
    expect((await ownerClient.call('GET', `/businesses/${SHARMA}/compliances/cmp_gstr1_current`)).body.data.status).not.toBe('COMPLETED');
  });

  it('roles without compliance.record_completion are refused; an accountant is allowed; a second completion is a conflict', async () => {
    const url = `/businesses/${SHARMA}/compliances/cmp_gstr1_current/completion`;
    for (const email of ['rohan.verma@sharmaeng.in', 'sunil@kulkarniassociates.in']) {
      const c = client(base);
      await c.login(email);
      expect((await c.call('POST', url, good)).status, email).toBe(403);
    }
    const before = await ledgerCount();
    const fin = client(base);
    await fin.login('kavita.menon@sharmaeng.in');
    const r = await fin.call('POST', url, { ...good, challanNumber: 'CH-778', challanAmount: 18250.5, notes: 'Filed after reconciliation' });
    expect(r.status).toBe(200);
    expect(r.body.message).toMatch(/not by MyCA/);
    expect(r.body.data).toMatchObject({ status: 'COMPLETED', acknowledgementNumber: 'ARN-AA270525000123', challanNumber: 'CH-778', filedBy: 'Kavita Menon' });
    expect(await ledgerCount()).toBe(before + 2); // the workflow action and the status change, in the same transaction
    const hist = (await fin.call('GET', `/businesses/${SHARMA}/compliances/cmp_gstr1_current/completions`)).body.data;
    expect(hist).toHaveLength(1);
    expect(hist[0]).toMatchObject({ referenceNumber: 'ARN-AA270525000123', recordedBy: 'Kavita Menon', amountPaid: 18250.5 });
    expect(hist[0].userAttestation).toBe(good.attestation);
    expect((await fin.call('POST', url, good)).status).toBe(409);
    expect((await fin.call('GET', `/businesses/${SHARMA}/audit/verify`)).body.data.ok).toBe(true);
    // the completion history cannot be rewritten at the database level
    await expect(asRajesh((c) => c.query(`UPDATE workflow_completions SET reference_number = 'X'`))).rejects.toThrow(/permission denied/i);
  });

  it('is all-or-nothing: if the ledger write fails, the completion is rolled back too', async () => {
    const failing: Ledger = { ...realLedger, append: async (c, b, a, input) => {
      if (input.action === 'COMPLIANCE_STATUS_CHANGED') throw new Error('ledger unavailable');
      return realLedger.append(c, b, a, input);
    } };
    const c = client(boot(failing));
    await c.login('rajesh.sharma@sharmaeng.in');
    const url = `/businesses/${SHARMA}/compliances`;
    const target = (await c.call('GET', url)).body.data.find((x: { status: string; id: string }) => x.status !== 'COMPLETED' && x.id !== 'cmp_gstr1_current');
    const entries = await ledgerCount();
    const rows = (await asRajesh((cc) => cc.query(`SELECT count(*)::int n FROM workflow_completions`))).rows[0].n;
    const r = await c.call('POST', `${url}/${target.id}/completion`, good);
    expect(r.status).toBe(500);
    expect(JSON.stringify(r.body)).not.toContain('ledger unavailable');
    expect(await ledgerCount()).toBe(entries);
    expect((await asRajesh((cc) => cc.query(`SELECT count(*)::int n FROM workflow_completions`))).rows[0].n).toBe(rows);
    expect((await c.call('GET', `${url}/${target.id}`)).body.data.status).toBe(target.status);
    expect((await c.call('GET', `/businesses/${SHARMA}/audit/verify`)).body.data.ok).toBe(true);
  });
});

describe('activity and notifications', () => {
  it('shows business activity but not security events, and notifications belong to one person', async () => {
    const o = client(base);
    await o.login('rajesh.sharma@sharmaeng.in');
    const act = (await o.call('GET', `/businesses/${SHARMA}/activity`)).body.data;
    expect(act.length).toBeGreaterThan(0);
    expect(act.some((x: { title: string }) => /sign-in/i.test(x.title))).toBe(false);
    const notes = (await o.call('GET', `/businesses/${SHARMA}/notifications`)).body.data;
    expect(notes).toHaveLength(4);
    expect((await o.call('POST', `/businesses/${SHARMA}/notifications/${notes[0].id}/read`)).status).toBe(200);
    expect((await o.call('GET', `/businesses/${SHARMA}/notifications`)).body.data.find((n: { id: string }) => n.id === notes[0].id).read).toBe(true);
    const other = client(base);
    await other.login('kavita.menon@sharmaeng.in');
    expect((await other.call('GET', `/businesses/${SHARMA}/notifications`)).body.data).toEqual([]);
    expect((await other.call('POST', `/businesses/${SHARMA}/notifications/${notes[1].id}/read`)).status).toBe(404);
  });
});
