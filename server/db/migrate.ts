import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import pg from 'pg';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'migrations');

export interface MigrateResult {
  applied: string[];
  skipped: string[];
}

/** Applies numbered .sql files in order, each in its own transaction. Idempotent: re-running applies nothing. */
export async function migrate(connectionString: string): Promise<MigrateResult> {
  const client = new pg.Client({ connectionString });
  await client.connect();
  const result: MigrateResult = { applied: [], skipped: [] };
  try {
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      filename text PRIMARY KEY, checksum text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now())`);
    await client.query('SELECT pg_advisory_lock(7240001)');
    const done = new Map<string, string>(
      (await client.query('SELECT filename, checksum FROM schema_migrations')).rows.map((r) => [r.filename, r.checksum]),
    );
    const files = readdirSync(dir).filter((f) => /^\d+_.+\.sql$/.test(f)).sort();
    for (const file of files) {
      // Normalise line endings so git's CRLF conversion on Windows never changes the checksum.
      const sql = readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
      const checksum = createHash('sha256').update(sql).digest('hex');
      const prior = done.get(file);
      if (prior) {
        if (prior !== checksum) throw new Error(`Migration ${file} was edited after it was applied. Add a new migration instead.`);
        result.skipped.push(file);
        continue;
      }
      try {
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (filename, checksum) VALUES ($1, $2)', [file, checksum]);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw new Error(`Migration ${file} failed: ${(err as Error).message}`);
      }
      result.applied.push(file);
    }
    await client.query('SELECT pg_advisory_unlock(7240001)');
  } finally {
    await client.end();
  }
  return result;
}

/** Wipes the public schema. Refuses anything that is not clearly a dev or test database. */
export async function resetSchema(connectionString: string): Promise<void> {
  const dbName = new URL(connectionString).pathname.replace(/^\//, '');
  if (!/_(dev|test)$/.test(dbName)) throw new Error(`Refusing to reset "${dbName}": only *_dev and *_test databases can be reset.`);
  const client = new pg.Client({ connectionString });
  await client.connect();
  try {
    await client.query('DROP SCHEMA public CASCADE');
    await client.query('CREATE SCHEMA public');
    await client.query('GRANT USAGE ON SCHEMA public TO PUBLIC');
  } finally {
    await client.end();
  }
}

// CLI: tsx server/db/migrate.ts [--reset] [--test]
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const useTest = process.argv.includes('--test');
  const url = useTest ? process.env.TEST_MIGRATION_DATABASE_URL : process.env.MIGRATION_DATABASE_URL;
  if (!url) {
    console.error(`${useTest ? 'TEST_MIGRATION_DATABASE_URL' : 'MIGRATION_DATABASE_URL'} is not set (run npm run server:env).`);
    process.exit(1);
  }
  (async () => {
    if (process.argv.includes('--reset')) {
      await resetSchema(url);
      console.log('Schema reset.');
    }
    const r = await migrate(url);
    console.log(`Applied: ${r.applied.join(', ') || 'none'}. Already applied: ${r.skipped.join(', ') || 'none'}.`);
  })().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
