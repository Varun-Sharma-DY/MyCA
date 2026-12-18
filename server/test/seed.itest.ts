import pg from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { DEMO_PASSWORD, seed } from '../db/seed.js';
import { verifyPassword } from '../src/password.js';
import { SAMPLE_COMPLIANCES } from '../../src/api/mockData/sampleCompliances.js';
import { freshTestDb, testUrls, withContext } from './helpers.js';

let app: pg.Pool;
let owner: pg.Pool;

beforeAll(async () => {
  await freshTestDb();
  await seed(testUrls().owner);
  app = new pg.Pool({ connectionString: testUrls().app });
  owner = new pg.Pool({ connectionString: testUrls().owner });
});
afterAll(async () => {
  await app.end();
  await owner.end();
});

describe('demo seed', () => {
  it('loads the demo business from the same dataset DEMO mode uses', async () => {
    const r = await withContext(app, { userId: 'usr_rajesh_sharma_01', businessId: 'biz_sharma_eng_01' }, async (c) => ({
      biz: (await c.query(`SELECT legal_name FROM businesses WHERE id = 'biz_sharma_eng_01'`)).rows[0],
      compliance: (await c.query(`SELECT count(*)::int n FROM compliance_items`)).rows[0].n,
      notices: (await c.query(`SELECT count(*)::int n FROM notices`)).rows[0].n,
      attachments: (await c.query(`SELECT count(*)::int n FROM notice_attachments`)).rows[0].n,
    }));
    expect(r.biz.legal_name).toBe('Sharma Engineering Private Limited');
    expect(r.compliance).toBe(SAMPLE_COMPLIANCES.filter((c) => c.businessId === 'biz_sharma_eng_01').length);
    expect(r.notices).toBeGreaterThan(0);
  });

  it('keeps jsonb payloads intact (workflow steps survive the round trip)', async () => {
    const orig = SAMPLE_COMPLIANCES.find((c) => c.id === 'cmp_gstr1_current')!;
    const row = await withContext(app, { userId: 'usr_rajesh_sharma_01', businessId: 'biz_sharma_eng_01' }, (c) =>
      c.query(`SELECT due_date::text d, data FROM compliance_items WHERE id = 'cmp_gstr1_current'`));
    expect(row.rows[0].d).toBe(orig.dueDate);
    expect(row.rows[0].data.workflowSteps).toEqual(orig.workflowSteps);
  });

  it('seeded users have Argon2id hashes that verify, and a wrong password does not', async () => {
    const { rows } = await owner.query(`SELECT password_hash FROM users WHERE email = 'rajesh.sharma@sharmaeng.in'`);
    expect(rows[0].password_hash.startsWith('$argon2id$')).toBe(true);
    expect(await verifyPassword(rows[0].password_hash, DEMO_PASSWORD)).toBe(true);
    expect(await verifyPassword(rows[0].password_hash, 'wrong')).toBe(false);
    expect(await verifyPassword('not-a-hash', DEMO_PASSWORD)).toBe(false);
  });

  it('memberships match the demo roles; each person sees only their own businesses', async () => {
    const seen = async (userId: string) =>
      (await withContext(app, { userId }, (c) => c.query(`SELECT id FROM businesses ORDER BY id`))).rows.map((r) => r.id);
    expect(await seen('usr_rajesh_sharma_01')).toEqual(['biz_apex_cloud_02', 'biz_sharma_eng_01']);
    expect(await seen('usr_rohan_verma_05')).toEqual(['biz_sharma_eng_01']);
    expect(await seen('usr_priya_salaried_03')).toEqual([]);
    const mine = await withContext(app, { userId: 'usr_rohan_verma_05' }, (c) => c.query(`SELECT role, status FROM memberships`));
    expect(mine.rows).toEqual([{ role: 'EMPLOYEE', status: 'ACTIVE' }]);
  });

  it('refuses to seed twice, and refuses any database that is not *_dev / *_test', async () => {
    await expect(seed(testUrls().owner)).rejects.toThrow(/already has users/);
    await expect(seed('postgres://x:y@localhost:5432/production')).rejects.toThrow(/Refusing to seed/);
  });
});
