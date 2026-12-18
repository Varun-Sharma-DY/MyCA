import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { migrate } from '../db/migrate.js';
import { freshTestDb, testUrls, withContext } from './helpers.js';

let app: pg.Pool;
let owner: pg.Pool;

beforeAll(async () => {
  await freshTestDb();
  const urls = testUrls();
  app = new pg.Pool({ connectionString: urls.app });
  owner = new pg.Pool({ connectionString: urls.owner });
  // two users, two businesses
  for (const [id, email] of [['u_a', 'a@example.com'], ['u_b', 'b@example.com']]) {
    await app.query(`INSERT INTO users (id, email, full_name, password_hash) VALUES ($1,$2,'Test User','x')`, [id, email]);
  }
  // a business and its first owner are created in ONE transaction: the only way in without an existing owner
  for (const [biz, user] of [['biz_a', 'u_a'], ['biz_b', 'u_b']]) {
    await withContext(app, { userId: user, businessId: biz }, async (c) => {
      await c.query(`INSERT INTO businesses (id, legal_name, entity_type, created_by) VALUES ($1,'Co','LLP',$2)`, [biz, user]);
      await c.query(`INSERT INTO memberships (business_id, user_id, email, full_name, role, status) VALUES ($1,$2,$3,'Test User','OWNER','ACTIVE')`, [biz, user, `${user}@example.com`]);
    });
  }
});
afterAll(async () => {
  await app.end();
  await owner.end();
});

const denied = (p: Promise<unknown>) => expect(p).rejects.toThrow(/permission denied/i);

describe('migrations', () => {
  it('build the schema on an empty database and are idempotent on re-run', async () => {
    const again = await migrate(testUrls().owner);
    expect(again.applied).toEqual([]);
    expect(again.skipped).toEqual(['001_init.sql', '002_membership_rls.sql', '003_audit_immutable.sql']);
  });
});

describe('row-level security', () => {
  it('is enabled AND forced on every table that carries business_id, plus businesses and memberships', async () => {
    const { rows } = await owner.query(`
      SELECT c.relname, c.relrowsecurity, c.relforcerowsecurity
      FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind = 'r'
        AND (c.relname IN ('businesses','memberships')
             OR EXISTS (SELECT 1 FROM information_schema.columns k
                        WHERE k.table_schema='public' AND k.table_name=c.relname AND k.column_name='business_id'))`);
    expect(rows.length).toBeGreaterThanOrEqual(20);
    const bad = rows.filter((r) => !r.relrowsecurity || !r.relforcerowsecurity).map((r) => r.relname);
    expect(bad).toEqual([]);
  });

  it('the API role cannot bypass it, create objects, or own tables', async () => {
    const { rows } = await owner.query(`SELECT rolsuper, rolbypassrls, rolcreatedb, rolcreaterole FROM pg_roles WHERE rolname='myca_app'`);
    expect(rows[0]).toEqual({ rolsuper: false, rolbypassrls: false, rolcreatedb: false, rolcreaterole: false });
    await expect(app.query('CREATE TABLE evil (x int)')).rejects.toThrow(/permission denied/i);
    const owned = await owner.query(`SELECT count(*)::int AS n FROM pg_tables WHERE schemaname='public' AND tableowner='myca_app'`);
    expect(owned.rows[0].n).toBe(0);
  });

  it('hides another business and rejects writes into it', async () => {
    await withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) =>
      c.query(`INSERT INTO notices (id, business_id, reference_number, authority, category, title, notice_date, status, created_by)
               VALUES ('n_a','biz_a','R1','GST','OTHER','A notice','2025-01-01','NEW','u_a')`));
    const seenByB = await withContext(app, { userId: 'u_b', businessId: 'biz_b' }, (c) => c.query(`SELECT id FROM notices`));
    expect(seenByB.rows).toEqual([]);
    const noContext = await withContext(app, {}, (c) => c.query(`SELECT id FROM notices`));
    expect(noContext.rows).toEqual([]);
    await expect(
      withContext(app, { userId: 'u_b', businessId: 'biz_b' }, (c) =>
        c.query(`INSERT INTO notices (business_id, reference_number, authority, category, title, notice_date, status, created_by)
                 VALUES ('biz_a','R2','GST','OTHER','forged','2025-01-01','NEW','u_b')`)),
    ).rejects.toThrow(/row-level security/i);
    // an update aimed at the other tenant's row matches nothing
    const upd = await withContext(app, { userId: 'u_b', businessId: 'biz_b' }, (c) => c.query(`UPDATE notices SET title='pwned' WHERE id='n_a'`));
    expect(upd.rowCount).toBe(0);
  });

  it('a user cannot see businesses they do not belong to, but sees their own', async () => {
    const own = await withContext(app, { userId: 'u_a' }, (c) => c.query(`SELECT id FROM businesses`));
    expect(own.rows.map((r) => r.id)).toEqual(['biz_a']);
    const mem = await withContext(app, { userId: 'u_a' }, (c) => c.query(`SELECT business_id FROM memberships`));
    expect(mem.rows.map((r) => r.business_id)).toEqual(['biz_a']);
  });

  it('refuses a child row that points at a parent in a different business', async () => {
    await expect(
      withContext(app, { userId: 'u_b', businessId: 'biz_b' }, (c) =>
        c.query(`INSERT INTO notice_timeline (business_id, notice_id, type, text, by) VALUES ('biz_b','n_a','NOTE','x','u_b')`)),
    ).rejects.toThrow(/foreign key/i);
  });
});

describe('append-only audit ledger', () => {
  const entry = `INSERT INTO audit_log (business_id, sequence, ts, actor_name, action, category, entity_type, entity_id, entity_label, summary, source, prev_hash, hash)
                 VALUES ('biz_a', 1, now(), 'A', 'PROFILE_UPDATED', 'PROFILE', 'BUSINESS', 'biz_a', 'Co', 's', 'SYSTEM', 'GENESIS', 'h1')`;

  it('the app role can INSERT and SELECT but UPDATE and DELETE fail with permission denied', async () => {
    await withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(entry));
    const rows = await withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(`SELECT sequence FROM audit_log`));
    expect(rows.rows).toHaveLength(1);
    await denied(withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(`UPDATE audit_log SET summary = 'edited'`)));
    await denied(withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(`DELETE FROM audit_log`)));
    await denied(app.query(`TRUNCATE audit_log`));
  });

  it('a duplicate sequence in the same business is refused', async () => {
    await expect(withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(entry))).rejects.toThrow(/unique|duplicate/i);
  });

  it('no other ledger-like table can be rewritten either (completions, attachments, timeline)', async () => {
    for (const t of ['workflow_completions', 'notice_attachments', 'notice_timeline', 'file_objects']) {
      await denied(withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(`UPDATE ${t} SET business_id = business_id`)));
      await denied(withContext(app, { userId: 'u_a', businessId: 'biz_a' }, (c) => c.query(`DELETE FROM ${t}`)));
    }
  });
});

describe('integrity constraints', () => {
  it('a reconciliation decision needs a note, and only the reopen columns can change afterwards', async () => {
    const ctx = { userId: 'u_a', businessId: 'biz_a' };
    await withContext(app, ctx, (c) =>
      c.query(`INSERT INTO discrepancies (id, business_id, period_code, status, title, data) VALUES ('d1','biz_a','2025-04','CONFLICT','t','{}')`));
    await expect(
      withContext(app, ctx, (c) =>
        c.query(`INSERT INTO discrepancy_resolutions (business_id, discrepancy_id, kind, note, resolved_by) VALUES ('biz_a','d1','EXPLAINED','   ','u_a')`)),
    ).rejects.toThrow(/check constraint/i);
    await withContext(app, ctx, (c) =>
      c.query(`INSERT INTO discrepancy_resolutions (id, business_id, discrepancy_id, kind, note, resolved_by) VALUES ('r1','biz_a','d1','EXPLAINED','Vendor confirmed','u_a')`));
    await denied(withContext(app, ctx, (c) => c.query(`UPDATE discrepancy_resolutions SET note = 'changed' WHERE id='r1'`)));
    await expect(
      withContext(app, ctx, (c) => c.query(`UPDATE discrepancy_resolutions SET reopened_at = now(), reopened_by='u_a' WHERE id='r1'`)),
    ).rejects.toThrow(/check constraint/i); // reopen needs a reason
    const ok = await withContext(app, ctx, (c) =>
      c.query(`UPDATE discrepancy_resolutions SET reopened_at = now(), reopened_by='u_a', reopen_reason='New evidence' WHERE id='r1'`));
    expect(ok.rowCount).toBe(1);
  });

  it('a corrected extracted field must carry the corrected value', async () => {
    const ctx = { userId: 'u_a', businessId: 'biz_a' };
    await withContext(app, ctx, (c) =>
      c.query(`INSERT INTO records (id, business_id, name, category, period, period_code, format, sha256_hash, status, uploaded_by_name, storage_ref_key, trust_level)
               VALUES ('rec1','biz_a','Stmt','BANK_RECORDS','{}','2025-04','PDF','abc','UPLOADED','A','k','USER_PROVIDED')`));
    await expect(
      withContext(app, ctx, (c) =>
        c.query(`INSERT INTO extracted_fields (business_id, record_id, field_key, status) VALUES ('biz_a','rec1','gstin','CORRECTED')`)),
    ).rejects.toThrow(/check constraint/i);
  });

  it('emails are case-insensitive unique and sessions store only a token hash', async () => {
    await expect(app.query(`INSERT INTO users (email, full_name, password_hash) VALUES ('A@EXAMPLE.COM','Dup','x')`)).rejects.toThrow(/unique|duplicate/i);
    const cols = await owner.query(`SELECT column_name FROM information_schema.columns WHERE table_name='sessions'`);
    expect(cols.rows.map((r) => r.column_name)).toContain('token_hash');
    expect(cols.rows.map((r) => r.column_name)).not.toContain('token');
  });

  it('every API-reachable table has an explicit grant list (no table is open to PUBLIC)', async () => {
    const { rows } = await owner.query(`
      SELECT table_name FROM information_schema.role_table_grants
      WHERE table_schema='public' AND grantee='PUBLIC'`);
    expect(rows).toEqual([]);
  });
});

// Last on purpose: it rebuilds the database, which wipes the rows the tests above rely on.
describe('migration safety', () => {
  it('refuses to run when an applied migration file has been edited', async () => {
    await owner.query(`UPDATE schema_migrations SET checksum = 'tampered'`);
    await expect(migrate(testUrls().owner)).rejects.toThrow(/edited after it was applied/);
    await freshTestDb();
  });
});
