// Generates server/.env for local development with fresh random secrets.
// Refuses to overwrite an existing file.
import { randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const target = new URL('./.env', import.meta.url);
if (existsSync(target)) {
  console.log('server/.env already exists, leaving it untouched.');
  process.exit(0);
}
const hex = () => randomBytes(32).toString('hex');
const template = readFileSync(new URL('./.env.example', import.meta.url), 'utf8')
  .replace('AUDIT_HMAC_KEY=', `AUDIT_HMAC_KEY=${hex()}`)
  .replace('TOKEN_SECRET=', `TOKEN_SECRET=${hex()}`);
writeFileSync(target, template, { mode: 0o600 });
console.log('Wrote server/.env with fresh random secrets (gitignored).');
