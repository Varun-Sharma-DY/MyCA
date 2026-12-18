import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createAuth } from '../src/auth/routes.js';
import { loadConfig } from '../src/config.js';
import { createLogger } from '../src/logger.js';
import type { MailMessage, Mailer } from '../src/mail.js';
import { DEMO_PASSWORD, seed } from '../db/seed.js';
import { freshTestDb, testUrls } from './helpers.js';

const hex = 'b'.repeat(64);
const servers: Server[] = [];
const mails: MailMessage[] = [];
const mailer: Mailer = { async send(m) { mails.push(m); } };
let owner: pg.Pool;
let app: pg.Pool;

function boot(overrides: Record<string, string> = {}) {
  const config = loadConfig({
    DATABASE_URL: testUrls().app, AUDIT_HMAC_KEY: hex, TOKEN_SECRET: hex, NODE_ENV: 'test',
    LOGIN_RATE_MAX: '1000', REGISTER_RATE_MAX: '1000', FORGOT_RATE_MAX: '1000', RATE_LIMIT_MAX: '100000',
    LOCKOUT_THRESHOLD: '3', LOCKOUT_MINUTES: '15', ...overrides,
  });
  const logger = createLogger('silent');
  const auth = createAuth({ pool: app, config, mailer, logger });
  const server = createApp({ config, logger, checkDb: async () => {}, mountApi: (api) => api.use('/auth', auth.router) }).listen(0);
  servers.push(server);
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

/** A tiny browser: keeps cookies between calls. */
function browser(base: string) {
  let cookie = '';
  let last: Response | undefined;
  const call = async (method: string, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await fetch(base + '/api/auth' + path, {
      method,
      headers: { ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...(cookie ? { cookie } : {}), ...headers },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    last = res;
    for (const sc of res.headers.getSetCookie()) {
      const [pair] = sc.split(';');
      const [name, value] = pair.split('=');
      cookie = value === '' ? '' : `${name}=${value}`;
    }
    const text = await res.text();
    return { status: res.status, body: text ? JSON.parse(text) : null, res };
  };
  return { call, get cookie() { return cookie; }, set cookie(v: string) { cookie = v; }, get last() { return last; } };
}

const until = async (f: () => boolean, ms = 3000) => {
  const t = Date.now();
  while (!f()) {
    if (Date.now() - t > ms) throw new Error('timed out waiting');
    await new Promise((r) => setTimeout(r, 20));
  }
};
const tokenFrom = (m: MailMessage) => /token=([\w-]+)/.exec(m.text)![1];
const RAJESH = { email: 'rajesh.sharma@sharmaeng.in', password: DEMO_PASSWORD };
let base: string;

beforeAll(async () => {
  await freshTestDb();
  await seed(testUrls().owner);
  app = new pg.Pool({ connectionString: testUrls().app });
  owner = new pg.Pool({ connectionString: testUrls().owner });
  base = boot();
});
afterAll(async () => {
  for (const s of servers) s.close();
  await app.end();
  await owner.end();
});

describe('registration', () => {
  it('creates an account, signs in with a hardened cookie, and never returns secrets', async () => {
    const b = browser(base);
    const r = await b.call('POST', '/register', { fullName: 'Asha Rao', email: 'Asha.Rao@Example.com', password: 'correct horse 9', agreeToTerms: true });
    expect(r.status).toBe(201);
    expect(r.body.data.user).toMatchObject({ email: 'asha.rao@example.com', fullName: 'Asha Rao', emailVerified: false, termsAccepted: true, currentBusinessId: '', businessRoles: [] });
    expect(JSON.stringify(r.body)).not.toMatch(/password|hash|token/i);
    const sc = r.res.headers.getSetCookie()[0];
    expect(sc).toMatch(/^myca_session=/);
    expect(sc).toMatch(/HttpOnly/i);
    expect(sc).toMatch(/SameSite=Lax/i);
    expect(sc).not.toMatch(/Max-Age|Expires/i); // browser-session cookie without "remember me"
    const db = await owner.query(`SELECT password_hash FROM users WHERE email='asha.rao@example.com'`);
    expect(db.rows[0].password_hash.startsWith('$argon2id$')).toBe(true);
    expect((await b.call('GET', '/me')).body.data.email).toBe('asha.rao@example.com');
  });

  it('stores only a hash of the session token', async () => {
    const b = browser(base);
    await b.call('POST', '/login', RAJESH);
    const raw = b.cookie.split('=')[1];
    const { rows } = await owner.query(`SELECT token_hash FROM sessions`);
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect(Buffer.from(r.token_hash).toString('utf8')).not.toContain(raw);
    expect((await owner.query(`SELECT count(*)::int n FROM sessions WHERE encode(token_hash,'escape') LIKE $1`, [`%${raw.slice(0, 10)}%`])).rows[0].n).toBe(0);
  });

  it('rejects weak and invalid input with fieldErrors, and duplicate emails with 409 (case-insensitive)', async () => {
    const b = browser(base);
    let r = await b.call('POST', '/register', { fullName: 'A', email: 'nope', password: 'short' });
    expect(r.status).toBe(422);
    expect(Object.keys(r.body.fieldErrors).sort()).toEqual(['email', 'fullName', 'password']);
    r = await b.call('POST', '/register', { fullName: 'Weak Pass', email: 'weak@example.com', password: 'password123' });
    expect(r.body.fieldErrors.password).toBe('This password is too common');
    r = await b.call('POST', '/register', { fullName: 'Name Inside', email: 'sunshine.k@example.com', password: 'my-sunshine.k-pass' });
    expect(r.body.fieldErrors.password).toMatch(/email name/);
    r = await b.call('POST', '/register', { fullName: 'Rajesh Again', email: 'RAJESH.SHARMA@sharmaeng.in', password: 'another strong pass 1' });
    expect(r.status).toBe(409);
    expect(r.body.fieldErrors.email).toBe('Email already registered');
  });

  it('sends a verification email, whose one-time link verifies the address exactly once', async () => {
    const b = browser(base);
    const before = mails.length;
    await b.call('POST', '/register', { fullName: 'Vera Fy', email: 'vera@example.com', password: 'a fine passphrase 7' });
    await until(() => mails.length > before);
    const token = tokenFrom(mails[mails.length - 1]);
    expect(mails[mails.length - 1].to).toBe('vera@example.com');
    expect((await b.call('POST', '/verify-email', { token })).status).toBe(200);
    expect((await b.call('GET', '/me')).body.data.emailVerified).toBe(true);
    expect((await b.call('POST', '/verify-email', { token })).status).toBe(400); // single use
    expect((await b.call('POST', '/verify-email', { token: 'x'.repeat(43) })).status).toBe(400);
    const raw = await owner.query(`SELECT count(*)::int n FROM auth_tokens WHERE encode(token_hash,'escape') LIKE $1`, [`%${token.slice(0, 10)}%`]);
    expect(raw.rows[0].n).toBe(0);
  });
});

describe('sign-in', () => {
  it('signs a seeded user in and returns their business roles', async () => {
    const b = browser(base);
    const r = await b.call('POST', '/login', RAJESH);
    expect(r.status).toBe(200);
    expect(r.body.data.user.businessRoles).toEqual([
      { businessId: 'biz_sharma_eng_01', role: 'OWNER' },
      { businessId: 'biz_apex_cloud_02', role: 'FINANCE_ADMIN' },
    ]);
    expect(r.body.data.user.currentBusinessId).toBe('biz_sharma_eng_01');
  });

  it('"remember me" makes the cookie persistent; otherwise it is a session cookie', async () => {
    const a = browser(base);
    await a.call('POST', '/login', { ...RAJESH, rememberMe: true });
    expect(a.last!.headers.getSetCookie()[0]).toMatch(/Max-Age=2592000/);
    const b = browser(base);
    await b.call('POST', '/login', RAJESH);
    expect(b.last!.headers.getSetCookie()[0]).not.toMatch(/Max-Age/);
  });

  it('answers unknown user and wrong password identically (no account enumeration)', async () => {
    const b = browser(base);
    const strip = (x: any) => ({ status: x.status, message: x.body.message, fieldErrors: x.body.fieldErrors, cookie: x.res.headers.get('set-cookie') });
    const wrong = await b.call('POST', '/login', { email: 'rajesh.sharma@sharmaeng.in', password: 'definitely-wrong' });
    const unknown = await b.call('POST', '/login', { email: 'nobody.at.all@example.com', password: 'definitely-wrong' });
    expect(wrong.status).toBe(401);
    expect(strip(unknown)).toEqual(strip(wrong));
  });

  it('issues a fresh session token on every sign-in (no session fixation)', async () => {
    const b = browser(base);
    await b.call('POST', '/login', RAJESH);
    const first = b.cookie;
    await b.call('POST', '/login', RAJESH);
    expect(b.cookie).not.toBe(first);
  });

  it('locks the account after repeated failures: even the right password then looks like any other failure', async () => {
    const b = browser(base);
    await b.call('POST', '/register', { fullName: 'Lock Me', email: 'lockme@example.com', password: 'lock me up 2025' });
    await b.call('POST', '/logout');
    for (let i = 0; i < 3; i++) expect((await b.call('POST', '/login', { email: 'lockme@example.com', password: 'bad-guess' })).status).toBe(401);
    const locked = await b.call('POST', '/login', { email: 'lockme@example.com', password: 'lock me up 2025' });
    const unknown = await b.call('POST', '/login', { email: 'ghost@example.com', password: 'lock me up 2025' });
    expect(locked.status).toBe(401);
    expect(locked.body.message).toBe(unknown.body.message);
    // the lock ends by itself
    await owner.query(`UPDATE users SET locked_until = now() - interval '1 minute' WHERE email='lockme@example.com'`);
    expect((await b.call('POST', '/login', { email: 'lockme@example.com', password: 'lock me up 2025' })).status).toBe(200);
    expect((await owner.query(`SELECT failed_login_count FROM users WHERE email='lockme@example.com'`)).rows[0].failed_login_count).toBe(0);
  });

  it('rate-limits sign-in per address and email with a 429 (unknown emails too)', async () => {
    const limited = boot({ LOGIN_RATE_MAX: '3' });
    const b = browser(limited);
    const codes: number[] = [];
    for (let i = 0; i < 5; i++) codes.push((await b.call('POST', '/login', { email: 'ghost2@example.com', password: 'x' })).status);
    expect(codes).toEqual([401, 401, 401, 429, 429]);
    expect((await b.call('POST', '/login', { email: 'someone.else@example.com', password: 'x' })).status).toBe(401); // other emails unaffected
  });
});

describe('sessions', () => {
  it('logout invalidates the session server-side, not just the cookie', async () => {
    const b = browser(base);
    await b.call('POST', '/login', RAJESH);
    const stolen = b.cookie;
    expect((await b.call('GET', '/sessions')).status).toBe(200);
    await b.call('POST', '/logout');
    expect(b.cookie).toBe('');
    b.cookie = stolen; // an attacker replaying the old cookie
    expect((await b.call('GET', '/me')).body.data).toBeNull();
    expect((await b.call('GET', '/sessions')).status).toBe(401);
  });

  it('rejects an expired session and a forged cookie', async () => {
    const b = browser(base);
    await b.call('POST', '/login', RAJESH);
    await owner.query(`UPDATE sessions SET expires_at = now() - interval '1 second' WHERE user_id = 'usr_rajesh_sharma_01'`);
    expect((await b.call('GET', '/me')).body.data).toBeNull();
    b.cookie = 'myca_session=' + 'A'.repeat(43);
    expect((await b.call('GET', '/me')).body.data).toBeNull();
    expect((await b.call('GET', '/sessions')).status).toBe(401);
  });

  it('lists a user\'s sessions, lets them revoke another, and hides other users\' sessions', async () => {
    const a = browser(base);
    const a2 = browser(base);
    const other = browser(base);
    await a.call('POST', '/login', RAJESH);
    await a2.call('POST', '/login', RAJESH);
    await other.call('POST', '/login', { email: 'kavita.menon@sharmaeng.in', password: DEMO_PASSWORD });
    const list = (await a.call('GET', '/sessions')).body.data as { id: string; current: boolean }[];
    expect(list.filter((s) => s.current)).toHaveLength(1);
    const otherId = ((await other.call('GET', '/sessions')).body.data as { id: string }[])[0].id;
    expect((await a.call('DELETE', `/sessions/${otherId}`)).status).toBe(404); // not yours
    expect((await other.call('GET', '/me')).body.data.email).toBe('kavita.menon@sharmaeng.in');
    const victim = list.find((s) => !s.current)!;
    expect((await a.call('DELETE', `/sessions/${victim.id}`)).status).toBe(200);
    expect((await a.call('GET', '/sessions')).body.data.find((s: any) => s.id === victim.id)).toBeUndefined();
  });
});

describe('password reset', () => {
  it('answers the same for known and unknown emails, and only mails real accounts', async () => {
    const b = browser(base);
    const before = mails.length;
    const known = await b.call('POST', '/forgot-password', { email: 'kavita.menon@sharmaeng.in' });
    const unknown = await b.call('POST', '/forgot-password', { email: 'no.such.user@example.com' });
    expect(known.status).toBe(200);
    expect(unknown.status).toBe(200);
    expect(known.body.data.message.replace('kavita.menon@sharmaeng.in', 'X')).toBe(unknown.body.data.message.replace('no.such.user@example.com', 'X'));
    await until(() => mails.length > before);
    await new Promise((r) => setTimeout(r, 150));
    expect(mails.slice(before).map((m) => m.to)).toEqual(['kavita.menon@sharmaeng.in']);
  });

  it('reset tokens are single-use, expire, change the password and sign every session out', async () => {
    const b = browser(base);
    const victim = browser(base);
    await victim.call('POST', '/login', { email: 'rohan.verma@sharmaeng.in', password: DEMO_PASSWORD });
    const before = mails.length;
    await b.call('POST', '/forgot-password', { email: 'rohan.verma@sharmaeng.in' });
    await until(() => mails.length > before);
    const token = tokenFrom(mails[mails.length - 1]);
    expect(mails[mails.length - 1].text).toContain('#/reset-password?token=');
    const weak = await b.call('POST', '/reset-password', { token, password: 'password123' });
    expect(weak.status).toBe(422);
    expect((await b.call('POST', '/reset-password', { token, password: 'a brand new passphrase 1' })).status).toBe(200);
    expect((await b.call('POST', '/reset-password', { token, password: 'another passphrase 22' })).status).toBe(400); // single use
    expect((await b.call('POST', '/login', { email: 'rohan.verma@sharmaeng.in', password: DEMO_PASSWORD })).status).toBe(401);
    expect((await b.call('POST', '/login', { email: 'rohan.verma@sharmaeng.in', password: 'a brand new passphrase 1' })).status).toBe(200);
    expect((await victim.call('GET', '/me')).body.data).toBeNull(); // old session revoked

    const n = mails.length;
    await b.call('POST', '/forgot-password', { email: 'rohan.verma@sharmaeng.in' });
    await until(() => mails.length > n);
    await owner.query(`UPDATE auth_tokens SET expires_at = now() - interval '1 second' WHERE used_at IS NULL`);
    expect((await b.call('POST', '/reset-password', { token: tokenFrom(mails[mails.length - 1]), password: 'yet another passphrase 3' })).status).toBe(400);
  });

  it('a newer reset link invalidates the older one', async () => {
    const b = browser(base);
    const n = mails.length;
    await b.call('POST', '/forgot-password', { email: 'sunil@kulkarniassociates.in' });
    await until(() => mails.length > n);
    const first = tokenFrom(mails[mails.length - 1]);
    await b.call('POST', '/forgot-password', { email: 'sunil@kulkarniassociates.in' });
    await until(() => mails.length > n + 1);
    expect((await b.call('POST', '/reset-password', { token: first, password: 'old link passphrase 5' })).status).toBe(400);
    expect((await b.call('POST', '/reset-password', { token: tokenFrom(mails[mails.length - 1]), password: 'new link passphrase 5' })).status).toBe(200);
  });
});

describe('account', () => {
  it('requires a session, then records consent and updates the profile', async () => {
    const b = browser(base);
    expect((await b.call('POST', '/accept-terms', {})).status).toBe(401);
    expect((await b.call('PATCH', '/account', { fullName: 'X Y' })).status).toBe(401);
    await b.call('POST', '/register', { fullName: 'Consent Giver', email: 'consent@example.com', password: 'a giver passphrase 8' });
    const terms = await b.call('POST', '/accept-terms', {});
    expect(terms.body.data.user).toMatchObject({ termsAccepted: true, termsVersion: '2025.1', privacyVersion: '2025.1' });
    expect(terms.body.data.user.consentTimestamp).toBeTruthy();
    const upd = await b.call('PATCH', '/account', { fullName: 'Consent G.', phone: '+91 90000 00000' });
    expect(upd.body.data.user).toMatchObject({ fullName: 'Consent G.', phone: '+91 90000 00000' });
    expect((await b.call('PATCH', '/account', { fullName: 'Q' })).status).toBe(422);
    const cleared = await b.call('PATCH', '/account', { phone: '' });
    expect(cleared.body.data.user.phone).toBeUndefined();
  });
});

describe('cross-site request protection', () => {
  it('refuses state-changing requests from a foreign origin or a cross-site fetch, and non-JSON bodies', async () => {
    const b = browser(base);
    await b.call('POST', '/login', RAJESH);
    expect((await b.call('POST', '/logout', undefined, { origin: 'https://evil.example' })).status).toBe(403);
    expect((await b.call('POST', '/logout', undefined, { 'sec-fetch-site': 'cross-site' })).status).toBe(403);
    expect((await b.call('GET', '/me', undefined, { origin: 'https://evil.example' })).status).toBe(200); // reads are not state-changing
    const form = await fetch(`${base}/api/auth/logout`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', cookie: b.cookie }, body: 'a=1' });
    expect(form.status).toBe(415);
    // still signed in after all of those
    expect((await b.call('GET', '/me')).body.data.email).toBe('rajesh.sharma@sharmaeng.in');
    expect((await b.call('POST', '/logout', undefined, { origin: 'http://localhost:3000' })).status).toBe(200);
  });

  it('marks the cookie Secure in production', async () => {
    const prod = boot({ NODE_ENV: 'production' });
    const b = browser(prod);
    await b.call('POST', '/login', RAJESH);
    expect(b.last!.headers.getSetCookie()[0]).toMatch(/Secure/i);
  });
});
