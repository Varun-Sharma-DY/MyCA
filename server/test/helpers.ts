import { config as loadDotenv } from 'dotenv';
import pg from 'pg';
import { migrate, resetSchema } from '../db/migrate.js';

loadDotenv({ path: new URL('../.env', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') });

export function testUrls() {
  const app = process.env.TEST_DATABASE_URL;
  const owner = process.env.TEST_MIGRATION_DATABASE_URL;
  if (!app || !owner) throw new Error('TEST_DATABASE_URL / TEST_MIGRATION_DATABASE_URL are not set (run npm run server:env).');
  return { app, owner };
}

/** Rebuilds myca_test from the migrations. Safe: resetSchema refuses anything not named *_test / *_dev. */
export async function freshTestDb(): Promise<void> {
  const { owner } = testUrls();
  await resetSchema(owner);
  await migrate(owner);
}

export interface Ctx {
  userId?: string;
  businessId?: string;
}

/** Runs fn in a transaction with the request context set, exactly as the API will (SET LOCAL semantics). */
export async function withContext<T>(pool: pg.Pool, ctx: Ctx, fn: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`SELECT set_config('app.user_id', $1, true), set_config('app.business_id', $2, true)`, [ctx.userId ?? '', ctx.businessId ?? '']);
    const out = await fn(client);
    await client.query('COMMIT');
    return out;
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}
