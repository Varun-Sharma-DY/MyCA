import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createLedger } from '../src/audit/ledger.js';
import { authenticate } from '../src/auth/middleware.js';
import { createAuth } from '../src/auth/routes.js';
import { ALL_PERMISSION_KEYS, checkMemberRemoval, checkRoleChange, permissionsForRole, roleHasPermission, type Permission, type UserRole } from '../src/authz/policy.js';
import { ROUTE_REGISTRY, resolveBusinessAccess } from '../src/authz/tenant.js';
import { loadConfig } from '../src/config.js';
import { withContext } from '../src/db.js';
import { createLogger } from '../src/logger.js';
import { registerBusinessRoutes } from '../src/routes/businesses.js';
import { DEMO_PASSWORD, seed } from '../db/seed.js';
import { resolveAccess } from '../../src/services/memberService.js';
import { freshTestDb, testUrls } from './helpers.js';

const hex = 'c'.repeat(64);
const SHARMA = 'biz_sharma_eng_01';
const APEX = 'biz_apex_cloud_02';
const ROLES: UserRole[] = ['OWNER', 'FINANCE_ADMIN', 'COMPLIANCE_OFFICER', 'EMPLOYEE', 'EXTERNAL_CA', 'AUDITOR'];
const EMAIL: Record<UserRole, string> = {
  OWNER: 'rajesh.sharma@sharmaeng.in',
  FINANCE_ADMIN: 'kavita.menon@sharmaeng.in',
  COMPLIANCE_OFFICER: 'officer@sharmaeng.in',
  EMPLOYEE: 'rohan.verma@sharmaeng.in',
  EXTERNAL_CA: 'sunil@kulkarniassociates.in',
  AUDITOR: 'auditor@sharmaeng.in',
};
const USER_ID: Record<UserRole, string> = {
  OWNER: 'usr_rajesh_sharma_01',
  FINANCE_ADMIN: 'usr_kavita_menon_04',
  COMPLIANCE_OFFICER: 'usr_officer_t1',
  EMPLOYEE: 'usr_rohan_verma_05',
  EXTERNAL_CA: 'usr_sunil_kulkarni_06',
  AUDITOR: 'usr_auditor_t2',
};

let server: Server;
let base: string;
let app: pg.Pool;
let owner: pg.Pool;

/** As the business owner Rajesh, the way the API would act for him. */
const asOwner = <T>(fn: (c: pg.PoolClient) => Promise<T>, businessId = SHARMA) => withContext(app, { userId: USER_ID.OWNER, businessId }, fn);
const asUser = <T>(userId: string, businessId: string | undefined, fn: (c: pg.PoolClient) => Promise<T>) => withContext(app, { userId, businessId }, fn);

async function login(email: string): Promise<string> {
  const res = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password: DEMO_PASSWORD }),
  });
  expect(res.status).toBe(200);
  return res.headers.getSetCookie()[0].split(';')[0];
}
async function get(path: string, cookie?: string, method = 'GET') {
  const write = method !== 'GET';
  const res = await fetch(base + '/api' + path, {
    method,
    headers: { ...(cookie ? { cookie } : {}), ...(write ? { 'content-type': 'application/json' } : {}) },
    body: write ? '{}' : undefined,
  });
  return { status: res.status, body: await res.json().catch(() => null) };
}
/** Calls a registered route with the method it was registered under. */
const hit = (spec: { method: string; path: string }, businessId: string, cookie?: string) => get(`/businesses/${businessId}${path(spec.path)}`, cookie, spec.method.toUpperCase());
const setMember = (userId: string, patch: string, businessId = SHARMA) =>
  asOwner((c) => c.query(`UPDATE memberships SET ${patch} WHERE business_id = $1 AND user_id = $2`, [businessId, userId]), businessId);
const rowsVisible = (userId: string, businessId: string) =>
  asUser(userId, businessId, async (c) => {
    const out: Record<string, number> = {};
    for (const t of ['compliance_items', 'records', 'notices', 'discrepancies', 'audit_log', 'file_objects', 'business_preferences']) {
      out[t] = (await c.query(`SELECT count(*)::int n FROM ${t}`)).rows[0].n;
    }
    out.businesses = (await c.query(`SELECT count(*)::int n FROM businesses WHERE id = $1`, [businessId])).rows[0].n;
    return out;
  });
const total = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
const path = (specPath: string) => (specPath === '/' ? '' : specPath.replace(/:id\b/, 'cmp_gstr1_current'));

beforeAll(async () => {
  await freshTestDb();
  await seed(testUrls().owner);
  app = new pg.Pool({ connectionString: testUrls().app });
  owner = new pg.Pool({ connectionString: testUrls().owner });

  // two role holders the seed does not include
  const hash = (await owner.query(`SELECT password_hash FROM users WHERE id = $1`, [USER_ID.OWNER])).rows[0].password_hash;
  for (const role of ['COMPLIANCE_OFFICER', 'AUDITOR'] as const) {
    await app.query(`INSERT INTO users (id, email, full_name, password_hash, email_verified_at) VALUES ($1,$2,$3,$4,now())`, [USER_ID[role], EMAIL[role], `Test ${role}`, hash]);
    await asOwner((c) =>
      c.query(
        `INSERT INTO memberships (business_id, user_id, email, full_name, role, status, joined_at) VALUES ($1,$2,$3,$4,$5,'ACTIVE',now())`,
        [SHARMA, USER_ID[role], EMAIL[role], `Test ${role}`, role],
      ));
  }

  const config = loadConfig({ DATABASE_URL: testUrls().app, AUDIT_HMAC_KEY: hex, TOKEN_SECRET: hex, NODE_ENV: 'test', LOGIN_RATE_MAX: '10000', RATE_LIMIT_MAX: '1000000' });
  const logger = createLogger('silent');
  const auth = createAuth({ pool: app, config, mailer: { async send() {} }, logger });
  server = createApp({
    config,
    logger,
    checkDb: async () => {},
    mountApi: (api) => {
      api.use(authenticate(auth.service));
      api.use('/auth', auth.router);
      registerBusinessRoutes(api, app, createLedger(hex), config, auth.service);
    },
  }).listen(0);
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(async () => {
  server.close();
  await app.end();
  await owner.end();
});

// ───────────────────────────── policy table ─────────────────────────────
describe('role → permission policy (6 roles × 20 permissions)', () => {
  const X = true;
  // Written out in full on purpose: any change to src/services/accessControl.ts must be a conscious change here too.
  const EXPECTED: Record<UserRole, Partial<Record<Permission, boolean>>> = {
    OWNER: Object.fromEntries(ALL_PERMISSION_KEYS.map((p) => [p, X])),
    FINANCE_ADMIN: {
      'compliance.view': X, 'compliance.record_completion': X, 'compliance.escalate': X, 'records.view': X, 'records.upload': X, 'records.confirm_data': X,
      'financials.view': X, 'reconciliation.resolve': X, 'notices.view': X, 'notices.manage': X, 'integrations.view': X, 'integrations.manage': X,
      'business.view_identifiers': X, 'users.view': X, 'audit.view': X, 'data.export': X, 'settings.preferences': X,
    },
    COMPLIANCE_OFFICER: {
      'compliance.view': X, 'compliance.record_completion': X, 'compliance.escalate': X, 'records.view': X, 'records.upload': X, 'records.confirm_data': X,
      'financials.view': X, 'reconciliation.resolve': X, 'notices.view': X, 'notices.manage': X, 'business.view_identifiers': X, 'audit.view': X, 'settings.preferences': X,
    },
    EMPLOYEE: { 'compliance.view': X, 'records.upload': X, 'records.view': X, 'notices.view': X },
    EXTERNAL_CA: {
      'compliance.view': X, 'compliance.escalate': X, 'records.view': X, 'financials.view': X, 'notices.view': X, 'notices.manage': X,
      'integrations.view': X, 'business.view_identifiers': X, 'audit.view': X,
    },
    AUDITOR: { 'compliance.view': X, 'records.view': X, 'financials.view': X, 'notices.view': X, 'integrations.view': X, 'business.view_identifiers': X, 'audit.view': X },
  };

  it('has exactly 20 permissions and 6 roles', () => {
    expect(ALL_PERMISSION_KEYS).toHaveLength(20);
    expect(Object.keys(EXPECTED)).toHaveLength(6);
  });

  for (const role of ROLES) {
    it(`${role} matches the snapshot for every permission`, () => {
      for (const p of ALL_PERMISSION_KEYS) expect(roleHasPermission(role, p), `${role} / ${p}`).toBe(EXPECTED[role][p] === true);
      expect([...permissionsForRole(role)].sort()).toEqual(Object.keys(EXPECTED[role]).sort());
    });
  }
});

// ───────────────────────────── authorization matrix ─────────────────────────────
describe('authorization matrix: every business route × every role', () => {
  const cookies = {} as Record<UserRole, string>;
  beforeAll(async () => {
    for (const r of ROLES) cookies[r] = await login(EMAIL[r]);
  });

  it('registers the business routes (and the matrix grows with them)', () => {
    expect(ROUTE_REGISTRY.length).toBeGreaterThanOrEqual(4);
    expect(ROUTE_REGISTRY.some((r) => r.permission === 'users.view')).toBe(true);
  });

  it('allows a role exactly when the policy says so, and answers 403 otherwise', async () => {
    const failures: string[] = [];
    for (const spec of ROUTE_REGISTRY.filter((s) => s.method === 'get')) {
      for (const role of ROLES) {
        const { status } = await get(`/businesses/${SHARMA}${path(spec.path)}`, cookies[role]);
        const allowed = spec.permission === null || roleHasPermission(role, spec.permission);
        if (allowed ? status !== 200 : status !== 403) failures.push(`${role} ${spec.method} ${spec.path} -> ${status}, expected ${allowed ? 200 : 403}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('answers 401 to everyone who is not signed in', async () => {
    for (const spec of ROUTE_REGISTRY) {
      expect((await hit(spec, SHARMA)).status, `${spec.method} ${spec.path}`).toBe(401);
    }
    expect((await get('/businesses')).status).toBe(401);
  });

  it("answers 404 (not 403) to a signed-in stranger, so a business's existence is not revealed", async () => {
    const stranger = await login('priya.salaried@gmail.com'); // member of nothing
    for (const spec of ROUTE_REGISTRY) {
      const r = await hit(spec, SHARMA, stranger);
      expect(r.status, spec.path).toBe(404);
      expect(JSON.stringify(r.body)).not.toContain('Sharma');
    }
    expect((await get('/businesses', stranger)).body.data).toEqual([]);
  });

  it('cross-tenant: a member of one business gets 404 for the other, for every route and role', async () => {
    for (const role of ROLES) {
      if (role === 'OWNER') continue; // Rajesh is also a (finance admin) member of the second business
      for (const spec of ROUTE_REGISTRY) {
        const r = await hit(spec, APEX, cookies[role]);
        expect(r.status, `${role} ${spec.path}`).toBe(404);
        expect(JSON.stringify(r.body)).not.toContain('Apex');
      }
    }
    // the reverse: the second business's owner cannot reach Sharma Engineering
    const meera = await login('owner@apexcloud.example');
    for (const spec of ROUTE_REGISTRY) expect((await hit(spec, SHARMA, meera)).status).toBe(404);
    expect((await get('/businesses', meera)).body.data.map((b: { id: string }) => b.id)).toEqual([APEX]);
  });

  it('rejects malformed business ids', async () => {
    for (const id of ['..%2F..%2Fetc', "x'%20OR%20'1'='1", 'a'.repeat(200)]) {
      expect((await get(`/businesses/${id}`, cookies.OWNER)).status).toBe(404);
    }
  });

  it('a user sees only the businesses they belong to', async () => {
    expect((await get('/businesses', cookies.OWNER)).body.data.map((b: { id: string }) => b.id).sort()).toEqual([APEX, SHARMA]);
    expect((await get('/businesses', cookies.EMPLOYEE)).body.data.map((b: { id: string }) => b.id)).toEqual([SHARMA]);
  });
});

// ───────────────────────────── data minimisation ─────────────────────────────
describe('what each role is shown', () => {
  it('masks PAN, GSTIN and other identifiers for roles without business.view_identifiers; shows them to those with it', async () => {
    const full = (await get(`/businesses/${SHARMA}`, await login(EMAIL.OWNER))).body.data;
    const masked = (await get(`/businesses/${SHARMA}`, await login(EMAIL.EMPLOYEE))).body.data;
    expect(full.registrations.pan).toBe('AAACS8921K');
    expect(masked.registrations.pan).not.toContain('AAAC');
    expect(masked.registrations.pan).toMatch(/921K$/);
    expect(masked.registrations.gstin).not.toContain('27AAAC');
    for (const role of ['AUDITOR', 'EXTERNAL_CA', 'COMPLIANCE_OFFICER'] as const) {
      expect((await get(`/businesses/${SHARMA}`, await login(EMAIL[role]))).body.data.registrations.pan, role).toBe('AAACS8921K');
    }
  });

  it('lists members only to roles with users.view', async () => {
    expect((await get(`/businesses/${SHARMA}`, await login(EMAIL.EMPLOYEE))).body.data.members).toEqual([]);
    expect((await get(`/businesses/${SHARMA}`, await login(EMAIL.OWNER))).body.data.members.length).toBeGreaterThan(2);
  });

  it("reports the caller's own access", async () => {
    const r = (await get(`/businesses/${SHARMA}/access`, await login(EMAIL.AUDITOR))).body.data;
    expect(r.role).toBe('AUDITOR');
    expect([...r.permissions].sort()).toEqual([...permissionsForRole('AUDITOR')].sort());
  });
});

// ───────────────────────────── membership rules ─────────────────────────────
describe('membership rules (each enforced twice: by the API and by the database)', () => {
  const kavita = USER_ID.FINANCE_ADMIN;
  const probe = async (userId: string, email: string) => {
    const cookie = await login(email);
    return { api: await get(`/businesses/${SHARMA}`, cookie), db: total(await rowsVisible(userId, SHARMA)), list: (await get('/businesses', cookie)).body.data };
  };

  it('baseline: an active member can read through the API and the database', async () => {
    const p = await probe(kavita, EMAIL.FINANCE_ADMIN);
    expect(p.api.status).toBe(200);
    expect(p.db).toBeGreaterThan(10);
  });

  it('a SUSPENDED member is refused with the reason, sees no rows, and the business leaves their list', async () => {
    await setMember(kavita, `status = 'SUSPENDED'`);
    const p = await probe(kavita, EMAIL.FINANCE_ADMIN);
    expect(p.api.status).toBe(403);
    expect(p.api.body.message).toBe('Your access to this business has been suspended by an owner.');
    expect(p.db).toBe(0);
    expect(p.list).toEqual([]);
    await setMember(kavita, `status = 'ACTIVE'`);
    expect((await probe(kavita, EMAIL.FINANCE_ADMIN)).api.status).toBe(200);
  });

  it('a REMOVED member is refused, sees no rows', async () => {
    await setMember(kavita, `status = 'REMOVED'`);
    const p = await probe(kavita, EMAIL.FINANCE_ADMIN);
    expect(p.api.status).toBe(403);
    expect(p.api.body.message).toBe('You no longer have access to this business.');
    expect(p.db).toBe(0);
    await setMember(kavita, `status = 'ACTIVE'`);
  });

  it('an invitation that has not been accepted gives no access', async () => {
    await app.query(
      `INSERT INTO users (id, email, full_name, password_hash, email_verified_at) SELECT 'usr_invitee_t3','invitee@example.com','Invited Person', password_hash, now() FROM users WHERE id = $1`,
      [USER_ID.OWNER],
    );
    await asOwner((c) =>
      c.query(`INSERT INTO memberships (business_id, email, full_name, role, status, invited_by, invited_at) VALUES ($1,'invitee@example.com','Invited Person','EMPLOYEE','INVITED','Rajesh Sharma',now())`, [SHARMA]));
    const cookie = await login('invitee@example.com');
    const r = await get(`/businesses/${SHARMA}`, cookie);
    expect(r.status).toBe(403);
    expect(r.body.message).toBe('Your invitation has not been accepted yet.');
    expect(total(await rowsVisible('usr_invitee_t3', SHARMA))).toBe(0);
    expect((await get('/businesses', cookie)).body.data).toEqual([]);
  });

  it('an invitee can accept only their own invitation, and cannot change the role while doing so', async () => {
    const accept = (set: string) =>
      asUser('usr_invitee_t3', undefined, (c) => c.query(`UPDATE memberships SET ${set} WHERE email = 'invitee@example.com' AND business_id = $1`, [SHARMA]));
    await expect(accept(`user_id = 'usr_invitee_t3', status = 'ACTIVE', role = 'OWNER'`)).rejects.toThrow(/Only an owner can change a membership/);
    await expect(accept(`user_id = 'usr_invitee_t3', status = 'ACTIVE', email = 'someone@else.com'`)).rejects.toThrow(/Only an owner/);
    expect((await accept(`user_id = 'usr_invitee_t3', status = 'ACTIVE', joined_at = now()`)).rowCount).toBe(1);
    expect((await get(`/businesses/${SHARMA}`, await login('invitee@example.com'))).status).toBe(200);
    // a different person cannot take someone else's invitation
    await app.query(`INSERT INTO users (id, email, full_name, password_hash) SELECT 'usr_thief_t4','thief@example.com','Thief', password_hash FROM users WHERE id = $1`, [USER_ID.OWNER]);
    await asOwner((c) => c.query(`INSERT INTO memberships (business_id, email, full_name, role, status) VALUES ($1,'target@example.com','Target','OWNER','INVITED')`, [SHARMA]));
    const stolen = await asUser('usr_thief_t4', undefined, (c) =>
      c.query(`UPDATE memberships SET user_id = 'usr_thief_t4', status = 'ACTIVE' WHERE email = 'target@example.com'`));
    expect(stolen.rowCount).toBe(0);
  });

  it('time-limited access ends on its date, in the API and the database', async () => {
    const sunil = USER_ID.EXTERNAL_CA;
    await setMember(sunil, `access_expires_at = current_date + 30`);
    expect((await probe(sunil, EMAIL.EXTERNAL_CA)).api.status).toBe(200);
    await setMember(sunil, `access_expires_at = current_date - 1`);
    const p = await probe(sunil, EMAIL.EXTERNAL_CA);
    expect(p.api.status).toBe(403);
    expect(p.api.body.message).toMatch(/^Your time-limited access ended on \d{4}-\d{2}-\d{2}\. Ask an owner to extend it\.$/);
    expect(p.db).toBe(0);
    expect(p.list).toEqual([]);
    await setMember(sunil, `access_expires_at = current_date + 365`);
    expect((await probe(sunil, EMAIL.EXTERNAL_CA)).api.status).toBe(200);
  });

  it('the "external professionals" switch locks out EXTERNAL_CA only, and turning it back on restores access', async () => {
    const setSwitch = (allowed: boolean) =>
      asOwner((c) =>
        c.query(`UPDATE business_preferences SET data = jsonb_set(data, '{privacy,allowExternalProfessionalAccess}', $2::jsonb) WHERE business_id = $1`, [SHARMA, JSON.stringify(allowed)]));
    await setSwitch(false);
    const ca = await probe(USER_ID.EXTERNAL_CA, EMAIL.EXTERNAL_CA);
    expect(ca.api.status).toBe(403);
    expect(ca.api.body.message).toBe('This business has turned off access for external professionals.');
    expect(ca.list).toEqual([]); // and the business leaves their list
    // every table of business data is empty for them. Only the business row itself and the preferences row (which hold the
    // switch) stay readable at the database level; the API never returns either to them (see §10 of plan.md).
    const rows = await rowsVisible(USER_ID.EXTERNAL_CA, SHARMA);
    expect(Object.entries(rows).filter(([t, n]) => n > 0 && t !== 'businesses' && t !== 'business_preferences')).toEqual([]);
    expect((await probe(USER_ID.AUDITOR, EMAIL.AUDITOR)).api.status).toBe(200); // other roles unaffected
    expect((await probe(USER_ID.OWNER, EMAIL.OWNER)).api.status).toBe(200);
    await setSwitch(true);
    expect((await probe(USER_ID.EXTERNAL_CA, EMAIL.EXTERNAL_CA)).api.status).toBe(200);
  });

  it('a role change takes effect on the very next request (no cached privileges)', async () => {
    const cookie = await login(EMAIL.EMPLOYEE);
    expect((await get(`/businesses/${SHARMA}/members`, cookie)).status).toBe(403);
    await setMember(USER_ID.EMPLOYEE, `role = 'FINANCE_ADMIN'`);
    expect((await get(`/businesses/${SHARMA}/members`, cookie)).status).toBe(200);
    await setMember(USER_ID.EMPLOYEE, `role = 'EMPLOYEE'`);
    expect((await get(`/businesses/${SHARMA}/members`, cookie)).status).toBe(403);
  });

  it("server rules match the client's resolveAccess for the same memberships", async () => {
    const cases: { status: string; role: UserRole; expires: string | null }[] = [
      { status: 'ACTIVE', role: 'EMPLOYEE', expires: null },
      { status: 'SUSPENDED', role: 'EMPLOYEE', expires: null },
      { status: 'REMOVED', role: 'FINANCE_ADMIN', expires: null },
      { status: 'INVITED', role: 'EMPLOYEE', expires: null },
      { status: 'ACTIVE', role: 'EXTERNAL_CA', expires: '2099-12-31' },
      { status: 'ACTIVE', role: 'EXTERNAL_CA', expires: '2020-01-01' },
    ];
    for (const k of cases) {
      await setMember(USER_ID.AUDITOR, `status = '${k.status}', role = '${k.role}', access_expires_at = ${k.expires ? `'${k.expires}'` : 'NULL'}`);
      const client = resolveAccess(
        { id: USER_ID.AUDITOR, email: EMAIL.AUDITOR, businessRoles: [] },
        SHARMA,
        [{ id: 'm', businessId: SHARMA, userId: USER_ID.AUDITOR, email: EMAIL.AUDITOR, fullName: 'x', role: k.role, status: k.status as never, accessExpiresAt: k.expires ?? undefined }],
      );
      const server = await resolveBusinessAccess(app, USER_ID.AUDITOR, SHARMA);
      if (client.role) expect(server).toMatchObject({ kind: 'OK', role: client.role });
      else expect(server, JSON.stringify(k)).toMatchObject({ kind: 'DENIED', reason: client.reason });
    }
    await setMember(USER_ID.AUDITOR, `status = 'ACTIVE', role = 'AUDITOR', access_expires_at = NULL`);
  });
});

// ───────────────────────────── the database does not trust the context ─────────────────────────────
describe('row-level security without trusting the request context', () => {
  it("a non-member who sets another business's id in the context reads and writes nothing", async () => {
    const priya = 'usr_priya_salaried_03';
    expect(total(await rowsVisible(priya, SHARMA))).toBe(0);
    await expect(
      asUser(priya, SHARMA, (c) =>
        c.query(
          `INSERT INTO notices (business_id, reference_number, authority, category, title, notice_date, status, created_by) VALUES ($1,'X','GST','OTHER','forged','2025-01-01','NEW',$2)`,
          [SHARMA, priya],
        )),
    ).rejects.toThrow(/row-level security/);
    const upd = await asUser(priya, SHARMA, (c) => c.query(`UPDATE compliance_items SET status = 'COMPLETED'`));
    expect(upd.rowCount).toBe(0);
    expect((await asUser(priya, SHARMA, (c) => c.query(`SELECT id FROM businesses`))).rows).toEqual([]);
  });

  it('a member of one business cannot read the other by switching the context', async () => {
    expect(total(await rowsVisible(USER_ID.FINANCE_ADMIN, APEX))).toBe(0);
  });

  it('context set by one request cannot leak into the next one on the same connection', async () => {
    const single = new pg.Pool({ connectionString: testUrls().app, max: 1 });
    await withContext(single, { userId: USER_ID.OWNER, businessId: SHARMA }, async (c) => {
      expect((await c.query(`SELECT count(*)::int n FROM compliance_items`)).rows[0].n).toBeGreaterThan(0);
    });
    const after = await single.query(
      `SELECT current_setting('app.user_id', true) AS u, current_setting('app.business_id', true) AS b, (SELECT count(*)::int FROM compliance_items) AS n`,
    );
    expect(after.rows[0].u || '').toBe('');
    expect(after.rows[0].b || '').toBe('');
    expect(after.rows[0].n).toBe(0);
    await single.end();
  });

  it('a failed request rolls back its writes', async () => {
    await expect(
      asOwner(async (c) => {
        await c.query(`UPDATE business_preferences SET data = '{}'::jsonb WHERE business_id = $1`, [SHARMA]);
        throw new Error('boom');
      }),
    ).rejects.toThrow('boom');
    const data = (await asOwner((c) => c.query(`SELECT data FROM business_preferences WHERE business_id = $1`, [SHARMA]))).rows[0].data;
    expect(data.privacy).toBeDefined();
  });

  it('a non-member cannot change preferences, which hold the external-access switch', async () => {
    const upd = await asUser('usr_priya_salaried_03', SHARMA, (c) => c.query(`UPDATE business_preferences SET data = '{}'::jsonb WHERE business_id = $1`, [SHARMA]));
    expect(upd.rowCount).toBe(0);
  });
});

// ───────────────────────────── privilege escalation ─────────────────────────────
describe('nobody can make themselves more powerful', () => {
  it("a non-owner cannot add members or change anyone's role, including their own", async () => {
    for (const role of ['EMPLOYEE', 'FINANCE_ADMIN', 'COMPLIANCE_OFFICER', 'EXTERNAL_CA', 'AUDITOR'] as const) {
      const uid = USER_ID[role];
      await expect(
        asUser(uid, SHARMA, (c) =>
          c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ($1,$2,'evil@example.com','Evil','OWNER','ACTIVE')`, [SHARMA, uid])),
        `${role} insert`,
      ).rejects.toThrow(/row-level security/);
      const self = await asUser(uid, SHARMA, (c) => c.query(`UPDATE memberships SET role = 'OWNER' WHERE user_id = $1`, [uid]));
      expect(self.rowCount, `${role} self-promote`).toBe(0);
      const other = await asUser(uid, SHARMA, (c) => c.query(`UPDATE memberships SET status = 'REMOVED' WHERE user_id = $1`, [USER_ID.OWNER]));
      expect(other.rowCount, `${role} remove the owner`).toBe(0);
    }
    expect((await asOwner((c) => c.query(`SELECT role FROM memberships WHERE user_id = $1`, [USER_ID.EMPLOYEE]))).rows[0].role).toBe('EMPLOYEE');
  });

  it('a stranger cannot make themselves owner of an existing business, even one they "created" earlier', async () => {
    await app.query(`INSERT INTO users (id, email, full_name, password_hash) SELECT 'usr_squatter_t5','squatter@example.com','Squatter', password_hash FROM users WHERE id = $1`, [USER_ID.OWNER]);
    const squat = (businessId: string) =>
      asUser('usr_squatter_t5', businessId, (c) =>
        c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ($1,'usr_squatter_t5','squatter@example.com','S','OWNER','ACTIVE')`, [businessId]));
    await expect(squat(SHARMA)).rejects.toThrow(/row-level security/);
    // creates a business WITHOUT making themselves owner in the same transaction, then tries again later
    await asUser('usr_squatter_t5', 'biz_squat', (c) => c.query(`INSERT INTO businesses (id, legal_name, entity_type, created_by) VALUES ('biz_squat','S Co','LLP','usr_squatter_t5')`));
    await expect(squat('biz_squat')).rejects.toThrow(/row-level security/);
    expect((await asUser('usr_squatter_t5', 'biz_squat', (c) => c.query(`SELECT id FROM businesses`))).rows).toEqual([]);
  });

  it('a creator can make themselves the first owner only in the transaction that created the business', async () => {
    await asUser('usr_squatter_t5', 'biz_legit', async (c) => {
      await c.query(`INSERT INTO businesses (id, legal_name, entity_type, created_by) VALUES ('biz_legit','Legit Co','LLP','usr_squatter_t5')`);
      await c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ('biz_legit','usr_squatter_t5','squatter@example.com','S','OWNER','ACTIVE')`);
    });
    expect((await asUser('usr_squatter_t5', 'biz_legit', (c) => c.query(`SELECT id FROM businesses WHERE id = 'biz_legit'`))).rows).toHaveLength(1);
    // and cannot create a business in someone else's name
    await expect(
      asUser('usr_squatter_t5', 'biz_fake', (c) => c.query(`INSERT INTO businesses (id, legal_name, entity_type, created_by) VALUES ('biz_fake','F','LLP',$1)`, [USER_ID.OWNER])),
    ).rejects.toThrow(/row-level security/);
  });
});

// ───────────────────────────── last owner ─────────────────────────────
describe('a business always keeps an active owner', () => {
  const mk = async (biz: string, u1: string, u2: string) => {
    for (const u of [u1, u2]) await app.query(`INSERT INTO users (id, email, full_name, password_hash) VALUES ($1,$2,$1,'x')`, [u, `${u}@example.com`]);
    await asUser(u1, biz, async (c) => {
      await c.query(`INSERT INTO businesses (id, legal_name, entity_type, created_by) VALUES ($1,$1,'LLP',$2)`, [biz, u1]);
      await c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ($1,$2,$3,'One','OWNER','ACTIVE')`, [biz, u1, `${u1}@example.com`]);
    });
    await asUser(u1, biz, (c) =>
      c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ($1,$2,$3,'Two','EMPLOYEE','ACTIVE')`, [biz, u2, `${u2}@example.com`]));
  };
  const change = (actor: string, biz: string, target: string, set: string) =>
    asUser(actor, biz, (c) => c.query(`UPDATE memberships SET ${set} WHERE business_id = $1 AND user_id = $2`, [biz, target]));
  const ownersVisibleTo = (actor: string, biz: string) =>
    asUser(actor, biz, async (c) => (await c.query(`SELECT count(*)::int n FROM memberships WHERE business_id = $1 AND role = 'OWNER' AND status = 'ACTIVE'`, [biz])).rows[0].n as number);
  const LAST = /at least one active owner/;

  it('refuses to demote, suspend or remove the only owner', async () => {
    await mk('biz_lo', 'u_lo1', 'u_lo2');
    await expect(change('u_lo1', 'biz_lo', 'u_lo1', `role = 'FINANCE_ADMIN'`)).rejects.toThrow(LAST);
    await expect(change('u_lo1', 'biz_lo', 'u_lo1', `status = 'SUSPENDED'`)).rejects.toThrow(LAST);
    await expect(change('u_lo1', 'biz_lo', 'u_lo1', `status = 'REMOVED'`)).rejects.toThrow(LAST);
    await expect(change('u_lo1', 'biz_lo', 'u_lo1', `status = 'INVITED'`)).rejects.toThrow(LAST);
    // the client's own guard says the same thing
    const members = [{ id: 'a', role: 'OWNER', status: 'ACTIVE' }, { id: 'b', role: 'EMPLOYEE', status: 'ACTIVE' }] as never[];
    expect(checkRoleChange(members, members[0], 'EMPLOYEE').allowed).toBe(false);
    expect(checkMemberRemoval(members, members[0]).allowed).toBe(false);
  });

  it('allows it once another active owner exists, and then protects the new sole owner', async () => {
    await change('u_lo1', 'biz_lo', 'u_lo2', `role = 'OWNER'`);
    await change('u_lo1', 'biz_lo', 'u_lo1', `role = 'FINANCE_ADMIN'`); // now fine
    await expect(change('u_lo2', 'biz_lo', 'u_lo2', `status = 'REMOVED'`)).rejects.toThrow(LAST);
    await expect(change('u_lo2', 'biz_lo', 'u_lo2', `role = 'EMPLOYEE'`)).rejects.toThrow(LAST);
  });

  it('a suspended second owner does not count as an active owner', async () => {
    await mk('biz_lo2', 'u_lo3', 'u_lo4');
    await change('u_lo3', 'biz_lo2', 'u_lo4', `role = 'OWNER'`);
    await change('u_lo3', 'biz_lo2', 'u_lo4', `status = 'SUSPENDED'`);
    await expect(change('u_lo3', 'biz_lo2', 'u_lo3', `role = 'EMPLOYEE'`)).rejects.toThrow(LAST);
  });

  it('two owners demoting each other at the same moment cannot leave the business ownerless', async () => {
    await mk('biz_race', 'u_r1', 'u_r2');
    await change('u_r1', 'biz_race', 'u_r2', `role = 'OWNER'`);
    const results = await Promise.allSettled([
      change('u_r1', 'biz_race', 'u_r1', `role = 'EMPLOYEE'`),
      change('u_r2', 'biz_race', 'u_r2', `role = 'EMPLOYEE'`),
    ]);
    expect(results.filter((r) => r.status === 'fulfilled').length).toBeLessThanOrEqual(1);
    const left = Math.max(await ownersVisibleTo('u_r1', 'biz_race'), await ownersVisibleTo('u_r2', 'biz_race'));
    expect(left).toBeGreaterThanOrEqual(1);
  });
});
