import pg from 'pg';

// Return dates as plain 'YYYY-MM-DD' strings (not JS Dates shifted by timezone), money as numbers, bigint as numbers.
pg.types.setTypeParser(1082, (v) => v);
pg.types.setTypeParser(1700, (v) => parseFloat(v));
pg.types.setTypeParser(20, (v) => Number(v));

export function createPool(connectionString: string): pg.Pool {
  return new pg.Pool({ connectionString, max: 10, idleTimeoutMillis: 30_000, connectionTimeoutMillis: 5_000 });
}

export async function pingDb(pool: pg.Pool): Promise<void> {
  await pool.query('select 1');
}

export interface RequestContext {
  userId?: string;
  businessId?: string;
}

/**
 * Runs fn in one transaction with the request context set via set_config(..., is_local = true),
 * i.e. SET LOCAL semantics: the values vanish at COMMIT/ROLLBACK and can never leak to another
 * request on the same pooled connection. Row-level security reads these values.
 */
export async function withContext<T>(pool: pg.Pool, ctx: RequestContext, fn: (c: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`SELECT set_config('app.user_id', $1, true), set_config('app.business_id', $2, true)`, [ctx.userId ?? '', ctx.businessId ?? '']);
    const out = await fn(client);
    await client.query('COMMIT');
    return out;
  } catch (e) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw e;
  } finally {
    client.release();
  }
}
