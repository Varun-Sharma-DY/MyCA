import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { HttpError } from '../errors.js';
import { readCookie, SESSION_COOKIE } from './cookies.js';
import type { AuthService } from './service.js';

declare module 'express-serve-static-core' {
  interface Request {
    auth?: { userId: string; sessionId: string };
  }
}

/** Attaches req.auth when the cookie resolves to a live session. Never rejects; use requireAuth for that. */
export function authenticate(auth: AuthService): RequestHandler {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (req.auth) return next(); // already resolved earlier in this request
      const token = readCookie(req, SESSION_COOKIE);
      if (token && token.length <= 200) {
        const s = await auth.resolveSession(token);
        if (s) req.auth = { userId: s.userId, sessionId: s.sessionId };
      }
      next();
    } catch (e) {
      next(e);
    }
  };
}

export const requireAuth: RequestHandler = (req, _res, next) =>
  next(req.auth ? undefined : new HttpError(401, 'Authentication required.'));

/**
 * CSRF defence for cookie sessions, layered on top of SameSite=Lax:
 *  - a browser that says the request is cross-site (Sec-Fetch-Site) is refused;
 *  - an Origin header, when present, must be on the allow-list;
 *  - a state-changing request that carries a body must be JSON, which an HTML form cannot send.
 */
export function csrfGuard(allowedOrigins: string[], opts: { multipartPaths?: RegExp } = {}): RequestHandler {
  const allowed = new Set(allowedOrigins);
  return (req, _res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return next();
    const site = req.headers['sec-fetch-site'];
    if (site === 'cross-site') return next(new HttpError(403, 'Cross-site requests are not allowed.'));
    const origin = req.headers.origin;
    if (typeof origin === 'string' && !allowed.has(origin.replace(/\/+$/, ''))) {
      return next(new HttpError(403, 'This origin is not allowed.'));
    }
    const hasBody = Number(req.headers['content-length'] ?? 0) > 0 || req.headers['transfer-encoding'] !== undefined;
    if (hasBody && !req.is('application/json') && !(opts.multipartPaths?.test(req.path) && req.is('multipart/form-data'))) {
      return next(new HttpError(415, 'Requests must be sent as JSON.'));
    }
    next();
  };
}
