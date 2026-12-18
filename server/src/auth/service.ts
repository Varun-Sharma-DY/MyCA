import type pg from 'pg';
import type { Config } from '../config.js';
import { withContext } from '../db.js';
import { hashPassword, verifyPassword } from '../password.js';
import { hashToken, newToken } from './tokens.js';

/** Mirrors the client's `User` (src/types/business.ts) so the UI needs no changes. */
export interface UserDto {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  emailVerified: boolean;
  mfaEnabled: boolean;
  createdAt: string;
  currentBusinessId: string;
  businessRoles: { businessId: string; role: string }[];
  onboardingCompleted: boolean;
  termsAccepted: boolean;
  termsVersion?: string;
  privacyVersion?: string;
  consentTimestamp?: string;
}

export interface SessionInfo {
  id: string;
  createdAt: string;
  lastSeenAt: string;
  expiresAt: string;
  userAgent?: string;
  current: boolean;
}

// A real argon2id hash of a random value, verified against when the account does not exist,
// so "no such user" costs the same time as "wrong password".
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= hashPassword(newToken()));

export class AuthService {
  constructor(private pool: pg.Pool, private config: Config) {}

  private tokenHash = (t: string) => hashToken(this.config.TOKEN_SECRET, t);

  async loadUser(userId: string): Promise<UserDto | null> {
    return withContext(this.pool, { userId }, async (c) => {
      const u = (await c.query(`SELECT * FROM users WHERE id = $1`, [userId])).rows[0];
      if (!u) return null;
      // Active, unexpired memberships only; RLS limits this to the user's own rows.
      const m = await c.query(
        `SELECT business_id, role FROM memberships
         WHERE user_id = $1 AND status = 'ACTIVE' AND (access_expires_at IS NULL OR access_expires_at >= current_date)
         ORDER BY (role = 'OWNER') DESC, joined_at NULLS LAST, business_id`,
        [userId],
      );
      return {
        id: u.id,
        email: u.email,
        fullName: u.full_name,
        ...(u.phone ? { phone: u.phone } : {}),
        emailVerified: u.email_verified_at !== null,
        mfaEnabled: u.mfa_enabled,
        createdAt: u.created_at.toISOString(),
        currentBusinessId: m.rows[0]?.business_id ?? '',
        businessRoles: m.rows.map((r) => ({ businessId: r.business_id, role: r.role })),
        onboardingCompleted: u.onboarding_completed,
        termsAccepted: u.terms_accepted_at !== null,
        ...(u.terms_version ? { termsVersion: u.terms_version } : {}),
        ...(u.privacy_version ? { privacyVersion: u.privacy_version } : {}),
        ...(u.terms_accepted_at ? { consentTimestamp: u.terms_accepted_at.toISOString() } : {}),
      };
    });
  }

  /** Creates a session and returns the raw token (shown once, to the cookie). */
  async createSession(userId: string, rememberMe: boolean, userAgent?: string, db: pg.Pool | pg.PoolClient = this.pool) {
    const token = newToken();
    const ttlMs = rememberMe ? this.config.SESSION_REMEMBER_DAYS * 86_400_000 : this.config.SESSION_HOURS * 3_600_000;
    await db.query(
      `INSERT INTO sessions (user_id, token_hash, remember_me, user_agent, expires_at) VALUES ($1,$2,$3,$4, now() + make_interval(secs => $5::float8))`,
      [userId, this.tokenHash(token), rememberMe, userAgent?.slice(0, 300) ?? null, ttlMs / 1000],
    );
    return { token, persistentDays: rememberMe ? this.config.SESSION_REMEMBER_DAYS : undefined };
  }

  /** Resolves a cookie token to a live session, or null. Revoked and expired sessions never resolve. */
  async resolveSession(token: string): Promise<{ sessionId: string; userId: string } | null> {
    const { rows } = await this.pool.query(
      `UPDATE sessions SET last_seen_at = CASE WHEN last_seen_at < now() - interval '5 minutes' THEN now() ELSE last_seen_at END
       WHERE token_hash = $1 AND revoked_at IS NULL AND expires_at > now()
       RETURNING id, user_id`,
      [this.tokenHash(token)],
    );
    return rows[0] ? { sessionId: rows[0].id, userId: rows[0].user_id } : null;
  }

  async revokeSession(sessionId: string, userId: string): Promise<boolean> {
    const r = await this.pool.query(`UPDATE sessions SET revoked_at = now() WHERE id = $1 AND user_id = $2 AND revoked_at IS NULL`, [sessionId, userId]);
    return (r.rowCount ?? 0) > 0;
  }

  async revokeAllSessions(userId: string, db: pg.Pool | pg.PoolClient = this.pool, exceptSessionId?: string): Promise<void> {
    await db.query(`UPDATE sessions SET revoked_at = now() WHERE user_id = $1 AND revoked_at IS NULL AND ($2::text IS NULL OR id <> $2)`, [userId, exceptSessionId ?? null]);
  }

  async listSessions(userId: string, currentSessionId: string): Promise<SessionInfo[]> {
    const { rows } = await this.pool.query(
      `SELECT id, created_at, last_seen_at, expires_at, user_agent FROM sessions
       WHERE user_id = $1 AND revoked_at IS NULL AND expires_at > now() ORDER BY created_at DESC`,
      [userId],
    );
    return rows.map((r) => ({
      id: r.id,
      createdAt: r.created_at.toISOString(),
      lastSeenAt: r.last_seen_at.toISOString(),
      expiresAt: r.expires_at.toISOString(),
      ...(r.user_agent ? { userAgent: r.user_agent } : {}),
      current: r.id === currentSessionId,
    }));
  }

  async register(input: { fullName: string; email: string; phone?: string; password: string; agreeToTerms?: boolean }): Promise<{ userId: string } | 'EMAIL_TAKEN'> {
    const passwordHash = await hashPassword(input.password);
    try {
      const { rows } = await this.pool.query(
        `INSERT INTO users (email, full_name, phone, password_hash, terms_accepted_at, terms_version, privacy_version)
         VALUES ($1,$2,$3,$4, CASE WHEN $5 THEN now() END, CASE WHEN $5 THEN '2025.1' END, CASE WHEN $5 THEN '2025.1' END)
         RETURNING id`,
        [input.email, input.fullName, input.phone ?? null, passwordHash, input.agreeToTerms === true],
      );
      return { userId: rows[0].id };
    } catch (e) {
      if ((e as { code?: string }).code === '23505') return 'EMAIL_TAKEN';
      throw e;
    }
  }

  /**
   * Returns the user id on success, null on any failure. Every failure path is indistinguishable to the caller:
   * unknown user, wrong password and a locked account all return null after a comparable amount of work.
   */
  async verifyLogin(email: string, password: string): Promise<string | null> {
    const { rows } = await this.pool.query(`SELECT id, password_hash, locked_until FROM users WHERE email = $1`, [email]);
    const u = rows[0];
    if (!u) {
      await verifyPassword(await getDummyHash(), password);
      return null;
    }
    const locked = u.locked_until && u.locked_until > new Date();
    const ok = await verifyPassword(u.password_hash, password);
    if (locked) return null; // even the correct password is refused while locked
    if (!ok) {
      await this.pool.query(
        `UPDATE users SET failed_login_count = failed_login_count + 1,
           locked_until = CASE WHEN failed_login_count + 1 >= $2::int THEN now() + make_interval(mins => $3::int) ELSE locked_until END
         WHERE id = $1`,
        [u.id, this.config.LOCKOUT_THRESHOLD, this.config.LOCKOUT_MINUTES],
      );
      return null;
    }
    await this.pool.query(`UPDATE users SET failed_login_count = 0, locked_until = NULL WHERE id = $1`, [u.id]);
    return u.id;
  }

  /** One-time tokens for email verification and password reset. Only a keyed hash is stored. */
  async issueToken(userId: string, purpose: 'EMAIL_VERIFY' | 'PASSWORD_RESET', ttlMinutes: number): Promise<string> {
    const token = newToken();
    await this.pool.query(
      `UPDATE auth_tokens SET used_at = now() WHERE user_id = $1 AND purpose = $2 AND used_at IS NULL`, // newest link wins
      [userId, purpose],
    );
    await this.pool.query(
      `INSERT INTO auth_tokens (user_id, purpose, token_hash, expires_at) VALUES ($1,$2,$3, now() + make_interval(mins => $4::int))`,
      [userId, purpose, this.tokenHash(token), ttlMinutes],
    );
    return token;
  }

  /** Atomically consumes a token: it can be used exactly once, and only before it expires. */
  async consumeToken(token: string, purpose: 'EMAIL_VERIFY' | 'PASSWORD_RESET', db: pg.Pool | pg.PoolClient = this.pool): Promise<string | null> {
    const { rows } = await db.query(
      `UPDATE auth_tokens SET used_at = now()
       WHERE token_hash = $1 AND purpose = $2 AND used_at IS NULL AND expires_at > now() RETURNING user_id`,
      [this.tokenHash(token), purpose],
    );
    return rows[0]?.user_id ?? null;
  }

  async userByEmail(email: string): Promise<{ id: string; fullName: string } | null> {
    const { rows } = await this.pool.query(`SELECT id, full_name FROM users WHERE email = $1`, [email]);
    return rows[0] ? { id: rows[0].id, fullName: rows[0].full_name } : null;
  }

  async markEmailVerified(userId: string): Promise<void> {
    await this.pool.query(`UPDATE users SET email_verified_at = coalesce(email_verified_at, now()), updated_at = now() WHERE id = $1`, [userId]);
  }

  async resetPassword(token: string, newPassword: string): Promise<boolean> {
    const hash = await hashPassword(newPassword);
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const userId = await this.consumeToken(token, 'PASSWORD_RESET', client);
      if (!userId) {
        await client.query('ROLLBACK');
        return false;
      }
      await client.query(`UPDATE users SET password_hash = $2, failed_login_count = 0, locked_until = NULL, updated_at = now() WHERE id = $1`, [userId, hash]);
      await this.revokeAllSessions(userId, client); // anyone holding an old session is signed out
      await client.query('COMMIT');
      return true;
    } catch (e) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw e;
    } finally {
      client.release();
    }
  }

  async acceptTerms(userId: string, termsVersion: string, privacyVersion: string): Promise<void> {
    await this.pool.query(`UPDATE users SET terms_accepted_at = now(), terms_version = $2, privacy_version = $3, updated_at = now() WHERE id = $1`, [userId, termsVersion, privacyVersion]);
  }

  async updateAccount(userId: string, u: { fullName?: string; phone?: string | null }): Promise<void> {
    await this.pool.query(
      `UPDATE users SET full_name = coalesce($2, full_name), phone = CASE WHEN $3 THEN $4 ELSE phone END, updated_at = now() WHERE id = $1`,
      [userId, u.fullName ?? null, u.phone !== undefined, u.phone ?? null],
    );
  }
}
