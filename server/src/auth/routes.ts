import { ipKeyGenerator, rateLimit } from 'express-rate-limit';
import { Router, type Request } from 'express';
import type pg from 'pg';
import { z } from 'zod';
import type { Config } from '../config.js';
import { failure, HttpError, success } from '../errors.js';
import type { Logger } from '../logger.js';
import type { Mailer } from '../mail.js';
import { validate } from '../validate.js';
import { clearSessionCookie, readCookie, SESSION_COOKIE, setSessionCookie } from './cookies.js';
import { authenticate, requireAuth } from './middleware.js';
import { passwordProblem } from './passwordPolicy.js';
import { AuthService } from './service.js';

const email = z
  .string('Invalid email format')
  .trim()
  .toLowerCase()
  .max(254, 'Invalid email format')
  .email('Invalid email format');

const registerBody = z
  .object({
    fullName: z.string('Full name is required').trim().min(2, 'Full name is required').max(120),
    email,
    phone: z.string().trim().max(30).optional(),
    password: z.string('Password is required').min(8, 'Min 8 characters required').max(128, 'Max 128 characters'),
    agreeToTerms: z.boolean().optional(),
  })
  .superRefine((v, ctx) => {
    const problem = passwordProblem(v.password, v.email);
    if (problem && v.password.length >= 8) ctx.addIssue({ code: 'custom', path: ['password'], message: problem });
  });

const loginBody = z.object({
  email,
  password: z.string('Password is required').min(1, 'Password is required').max(128, 'Password is required'),
  rememberMe: z.boolean().optional(),
});

const GENERIC_LOGIN_ERROR = 'The email or password is incorrect.';
const RESET_TTL_MIN = 30;
const VERIFY_TTL_MIN = 24 * 60;

export interface AuthDeps {
  pool: pg.Pool;
  config: Config;
  mailer: Mailer;
  logger: Logger;
}

const bodyEmail = (req: Request): string => (typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '');

export function createAuth(deps: AuthDeps) {
  const { config, mailer, logger } = deps;
  const service = new AuthService(deps.pool, config);
  const secure = config.NODE_ENV === 'production';

  const limiter = (max: number, message: string, windowMs = config.LOGIN_RATE_WINDOW_MS, byEmail = true) =>
    rateLimit({
      windowMs,
      limit: max,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      // ip + email, so one attacker cannot lock others out, and it applies equally to unknown emails
      keyGenerator: (req) => `${ipKeyGenerator(req.ip ?? '')}|${byEmail ? bodyEmail(req) : ''}`,
      handler: (req, res) => {
        res.status(429).json(failure(429, message, undefined, req.id));
      },
    });

  const router = Router();
  router.use(authenticate(service));

  const sendVerification = async (userId: string, to: string, fullName: string) => {
    const token = await service.issueToken(userId, 'EMAIL_VERIFY', VERIFY_TTL_MIN);
    await mailer.send({
      to,
      subject: 'Verify your MyCA email address',
      text: `Hello ${fullName},\n\nConfirm your email address:\n${config.PUBLIC_APP_URL}/#/verify-email?token=${token}\n\nThis link works once and expires in 24 hours. If you did not create a MyCA account, ignore this email.`,
    });
  };

  router.post(
    '/register',
    limiter(config.REGISTER_RATE_MAX, 'Too many sign-up attempts. Please try again later.', 60 * 60_000, false),
    validate({ body: registerBody }),
    async (req, res, next) => {
      try {
        const b = req.body as z.infer<typeof registerBody>;
        const result = await service.register(b);
        if (result === 'EMAIL_TAKEN') {
          throw new HttpError(409, 'An account with this email already exists. Please log in.', { email: 'Email already registered' });
        }
        const session = await service.createSession(result.userId, false, req.headers['user-agent']);
        setSessionCookie(res, session.token, { secure });
        void sendVerification(result.userId, b.email, b.fullName).catch((e) => logger.error('verification mail failed', { error: String(e?.message ?? e) }));
        const user = await service.loadUser(result.userId);
        res.status(201).json(success({ user }, 201, 'Account created. Please review Terms of Use & Privacy Policy.'));
      } catch (e) {
        next(e);
      }
    },
  );

  router.post(
    '/login',
    limiter(config.LOGIN_RATE_MAX, 'Too many sign-in attempts. Please wait a few minutes and try again.'),
    validate({ body: loginBody }),
    async (req, res, next) => {
      try {
        const b = req.body as z.infer<typeof loginBody>;
        const userId = await service.verifyLogin(b.email, b.password);
        // One message and one status for unknown user, wrong password and locked account.
        if (!userId) throw new HttpError(401, GENERIC_LOGIN_ERROR);
        const session = await service.createSession(userId, b.rememberMe === true, req.headers['user-agent']);
        setSessionCookie(res, session.token, { secure, persistentDays: session.persistentDays });
        res.json(success({ user: await service.loadUser(userId) }, 200, 'Authentication successful'));
      } catch (e) {
        next(e);
      }
    },
  );

  router.post('/logout', async (req, res, next) => {
    try {
      if (req.auth) await service.revokeSession(req.auth.sessionId, req.auth.userId);
      clearSessionCookie(res, secure);
      res.json(success({ success: true }));
    } catch (e) {
      next(e);
    }
  });

  // Matches the client: no session is not an error, the data is simply null.
  router.get('/me', async (req, res, next) => {
    try {
      const user = req.auth ? await service.loadUser(req.auth.userId) : null;
      if (!user && readCookie(req, SESSION_COOKIE)) clearSessionCookie(res, secure);
      res.json(success(user));
    } catch (e) {
      next(e);
    }
  });

  router.post(
    '/forgot-password',
    limiter(config.FORGOT_RATE_MAX, 'Too many requests. Please try again later.'),
    validate({ body: z.object({ email }) }),
    (req, res) => {
      const to = (req.body as { email: string }).email;
      // Identical response whether or not the account exists; the work happens after replying.
      res.json(success({ message: `If an account exists for ${to}, we have sent password reset instructions.` }));
      void (async () => {
        const u = await service.userByEmail(to);
        if (!u) return;
        const token = await service.issueToken(u.id, 'PASSWORD_RESET', RESET_TTL_MIN);
        await mailer.send({
          to,
          subject: 'Reset your MyCA password',
          text: `Hello ${u.fullName},\n\nChoose a new password:\n${config.PUBLIC_APP_URL}/#/reset-password?token=${token}\n\nThis link works once and expires in ${RESET_TTL_MIN} minutes. If you did not ask for this, ignore this email; your password is unchanged.`,
        });
      })().catch((e) => logger.error('reset mail failed', { error: String(e?.message ?? e) }));
    },
  );

  router.post(
    '/reset-password',
    limiter(config.FORGOT_RATE_MAX * 2, 'Too many attempts. Please try again later.', config.LOGIN_RATE_WINDOW_MS, false),
    validate({ body: z.object({ token: z.string().min(20).max(200), password: z.string().min(8, 'Min 8 characters required').max(128, 'Max 128 characters') }) }),
    async (req, res, next) => {
      try {
        const { token, password } = req.body as { token: string; password: string };
        const problem = passwordProblem(password);
        if (problem) throw new HttpError(422, 'Please choose a stronger password.', { password: problem });
        if (!(await service.resetPassword(token, password))) throw new HttpError(400, 'This reset link is invalid or has expired.');
        clearSessionCookie(res, secure);
        res.json(success({ success: true }, 200, 'Password updated. Please sign in.'));
      } catch (e) {
        next(e);
      }
    },
  );

  router.post(
    '/verify-email',
    limiter(config.FORGOT_RATE_MAX * 2, 'Too many attempts. Please try again later.', config.LOGIN_RATE_WINDOW_MS, false),
    validate({ body: z.object({ token: z.string().min(20).max(200) }) }),
    async (req, res, next) => {
      try {
        const userId = await service.consumeToken((req.body as { token: string }).token, 'EMAIL_VERIFY');
        if (!userId) throw new HttpError(400, 'This verification link is invalid or has expired.');
        await service.markEmailVerified(userId);
        res.json(success({ verified: true }, 200, 'Email successfully verified'));
      } catch (e) {
        next(e);
      }
    },
  );

  // ── signed-in account routes ──
  router.post('/accept-terms', requireAuth, validate({ body: z.object({ termsVersion: z.string().max(20).default('2025.1'), privacyVersion: z.string().max(20).default('2025.1') }) }), async (req, res, next) => {
    try {
      const b = req.body as { termsVersion: string; privacyVersion: string };
      await service.acceptTerms(req.auth!.userId, b.termsVersion, b.privacyVersion);
      res.json(success({ user: await service.loadUser(req.auth!.userId) }, 200, 'Legal terms and privacy policy accepted.'));
    } catch (e) {
      next(e);
    }
  });

  router.patch(
    '/account',
    requireAuth,
    validate({ body: z.object({ fullName: z.string().trim().min(2, 'Name is required').max(120).optional(), phone: z.string().trim().max(30).optional() }) }),
    async (req, res, next) => {
      try {
        const b = req.body as { fullName?: string; phone?: string };
        await service.updateAccount(req.auth!.userId, { fullName: b.fullName, phone: b.phone === undefined ? undefined : b.phone || null });
        res.json(success({ user: await service.loadUser(req.auth!.userId) }, 200, 'Account updated.'));
      } catch (e) {
        next(e);
      }
    },
  );

  router.get('/sessions', requireAuth, async (req, res, next) => {
    try {
      res.json(success(await service.listSessions(req.auth!.userId, req.auth!.sessionId)));
    } catch (e) {
      next(e);
    }
  });

  router.delete('/sessions/:id', requireAuth, validate({ params: z.object({ id: z.string().min(1).max(64) }) }), async (req, res, next) => {
    try {
      const ok = await service.revokeSession(req.params.id, req.auth!.userId);
      if (!ok) throw new HttpError(404, 'Session not found.');
      if (req.params.id === req.auth!.sessionId) clearSessionCookie(res, secure);
      res.json(success({ success: true }));
    } catch (e) {
      next(e);
    }
  });

  return { router, service };
}
