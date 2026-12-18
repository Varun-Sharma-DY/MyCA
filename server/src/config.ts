import { z } from 'zod';

const hexKey = z
  .string()
  .regex(/^[0-9a-fA-F]{64,}$/, 'must be at least 32 random bytes, hex-encoded (64+ hex chars)');

const baseSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(0).max(65535).default(4000),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error', 'silent']).default('info'),
  DATABASE_URL: z.string().url(),
  AUDIT_HMAC_KEY: hexKey,
  TOKEN_SECRET: hexKey,
  // Set true only behind a trusted reverse proxy, so req.ip and Secure cookies are right.
  TRUST_PROXY: z.enum(['true', 'false']).default('false').transform((v) => v === 'true'),
  BODY_LIMIT: z.string().default('100kb'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60_000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(300),
  // Browser origins allowed to make state-changing requests (CSRF defence, with SameSite=Lax cookies).
  ALLOWED_ORIGINS: z
    .string()
    .default('http://localhost:3000,http://127.0.0.1:3000')
    .transform((v) => v.split(',').map((o) => o.trim().replace(/\/+$/, '')).filter(Boolean)),
  MAIL_DRIVER: z.enum(['dev']).default('dev'),
  // Demo scaffold that creates starter obligations from MyCA's demo templates. Off by default in production.
  ENABLE_STARTER_SET: z.enum(['true', 'false']).optional(),
  // Where links in emails point (the web app). HashRouter today, so links look like <origin>/#/reset-password?token=...
  PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  // Auth limits (overridable so tests can exercise them quickly)
  LOGIN_RATE_MAX: z.coerce.number().int().positive().default(10),
  LOGIN_RATE_WINDOW_MS: z.coerce.number().int().positive().default(15 * 60_000),
  REGISTER_RATE_MAX: z.coerce.number().int().positive().default(20),
  FORGOT_RATE_MAX: z.coerce.number().int().positive().default(5),
  LOCKOUT_THRESHOLD: z.coerce.number().int().positive().default(5),
  LOCKOUT_MINUTES: z.coerce.number().int().positive().default(15),
  SESSION_HOURS: z.coerce.number().positive().default(12),
  SESSION_REMEMBER_DAYS: z.coerce.number().positive().default(30),
});

const schema = baseSchema.transform((c) => ({
  ...c,
  ENABLE_STARTER_SET: c.ENABLE_STARTER_SET === undefined ? c.NODE_ENV !== 'production' : c.ENABLE_STARTER_SET === 'true',
}));

export type Config = z.output<typeof schema>;

/** Validates the environment once at start-up and fails fast, naming every bad variable. */
export function loadConfig(env: Record<string, string | undefined> = process.env): Config {
  const parsed = schema.safeParse(env);
  if (!parsed.success) {
    const lines = parsed.error.issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`);
    throw new Error(`Invalid server configuration:\n${lines.join('\n')}`);
  }
  return parsed.data;
}
