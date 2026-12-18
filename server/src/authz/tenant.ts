import { Router, type NextFunction, type Request, type RequestHandler, type Response } from 'express';
import type pg from 'pg';
import type { AuditRecordInput, AuditLogEntry } from '../../../src/types/audit.js';
import type { Ledger } from '../audit/ledger.js';
import { withContext } from '../db.js';
import { HttpError } from '../errors.js';
import { PERMISSION_LABEL, roleHasPermission, roleLabel, type Permission, type UserRole } from './policy.js';

export interface TenantInfo {
  userId: string;
  businessId: string;
  role: UserRole;
  userName: string;
  /** Appends a ledger entry, attributed to the signed-in user, inside the transaction `c` (so it commits or rolls back with the change). */
  audit(c: pg.PoolClient, input: AuditRecordInput): Promise<AuditLogEntry>;
  /** Runs fn in one transaction with the user and business set for row-level security. All writes for a request go through this. */
  run<T>(fn: (c: pg.PoolClient) => Promise<T>): Promise<T>;
}

declare module 'express-serve-static-core' {
  interface Request {
    tenant?: TenantInfo;
  }
}

export type AccessResult =
  | { kind: 'NOT_FOUND' }
  | { kind: 'DENIED'; status: 'SUSPENDED' | 'REMOVED' | 'INVITED'; reason: string }
  | { kind: 'OK'; role: UserRole; userName: string };

/**
 * Works out what a signed-in user may do in a business. Same rules and wording as the client's resolveAccess
 * (src/services/memberService.ts), but decided from the database. A person with no membership gets NOT_FOUND,
 * so the response does not reveal that the business exists.
 */
export async function resolveBusinessAccess(pool: pg.Pool, userId: string, businessId: string): Promise<AccessResult> {
  return withContext(pool, { userId, businessId }, async (c) => {
    const { rows } = await c.query(
      `SELECT role, status, access_expires_at::text AS expires_on, (access_expires_at < current_date) AS expired,
              (SELECT full_name FROM users WHERE id = $2) AS user_name
       FROM memberships
       WHERE business_id = $1 AND (user_id = $2 OR (user_id IS NULL AND email = (SELECT email FROM users WHERE id = $2)))
       ORDER BY (user_id IS NOT NULL) DESC, id LIMIT 1`,
      [businessId, userId],
    );
    const m = rows[0];
    if (!m) return { kind: 'NOT_FOUND' as const };
    if (m.status === 'SUSPENDED') return { kind: 'DENIED' as const, status: 'SUSPENDED' as const, reason: 'Your access to this business has been suspended by an owner.' };
    if (m.status === 'REMOVED') return { kind: 'DENIED' as const, status: 'REMOVED' as const, reason: 'You no longer have access to this business.' };
    if (m.status === 'INVITED') return { kind: 'DENIED' as const, status: 'INVITED' as const, reason: 'Your invitation has not been accepted yet.' };
    if (m.expired) {
      return { kind: 'DENIED' as const, status: 'SUSPENDED' as const, reason: `Your time-limited access ended on ${m.expires_on}. Ask an owner to extend it.` };
    }
    if (m.role === 'EXTERNAL_CA') {
      const p = await c.query(`SELECT data -> 'privacy' ->> 'allowExternalProfessionalAccess' AS allowed FROM business_preferences WHERE business_id = $1`, [businessId]);
      if (p.rows[0]?.allowed === 'false') {
        return { kind: 'DENIED' as const, status: 'SUSPENDED' as const, reason: 'This business has turned off access for external professionals.' };
      }
    }
    return { kind: 'OK' as const, role: m.role as UserRole, userName: m.user_name as string };
  });
}

export const permissionDeniedMessage = (role: UserRole | null, permission: Permission): string =>
  `Your role (${roleLabel(role)}) does not allow this: ${PERMISSION_LABEL[permission].toLowerCase()}. Ask a business owner if you need access.`;

export interface RouteSpec {
  method: 'get' | 'post' | 'put' | 'patch' | 'delete';
  /** Path relative to /api/businesses/:businessId */
  path: string;
  /** null = any active member of the business */
  permission: Permission | null;
}

/** Every business-scoped route registers here, so the authorization matrix test can cover all of them automatically. */
export const ROUTE_REGISTRY: RouteSpec[] = [];

const BUSINESS_ID = /^[A-Za-z0-9_-]{1,64}$/;

export function createTenantRouter(pool: pg.Pool, ledger: Ledger) {
  const router = Router({ mergeParams: true });

  const ensureAccess = (permission: Permission | null): RequestHandler => async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (!req.auth) throw new HttpError(401, 'Authentication required.');
      const businessId = req.params.businessId;
      if (!BUSINESS_ID.test(businessId)) throw new HttpError(404, 'Business not found.');
      const access = await resolveBusinessAccess(pool, req.auth.userId, businessId);
      if (access.kind === 'NOT_FOUND') throw new HttpError(404, 'Business not found.');
      if (access.kind === 'DENIED') throw new HttpError(403, access.reason);
      const userId = req.auth.userId;
      if (permission && !roleHasPermission(access.role, permission)) {
        // A blocked action is itself worth a ledger line. Best effort: it must never change the 403.
        await withContext(pool, { userId, businessId }, (c) =>
          ledger.append(c, businessId, { userId, name: access.userName, role: access.role }, {
            action: 'PERMISSION_DENIED', source: 'SYSTEM',
            entity: { type: 'SESSION', id: req.auth!.sessionId, label: permission },
            summary: `${access.userName} (${roleLabel(access.role)}) was blocked from: ${PERMISSION_LABEL[permission].toLowerCase()}.`,
            context: `${req.method} ${req.baseUrl}${req.path}`,
          })).catch(() => undefined);
        throw new HttpError(403, permissionDeniedMessage(access.role, permission));
      }
      const actor = { userId, name: access.userName, role: access.role };
      req.tenant = {
        userId, businessId, role: access.role, userName: access.userName,
        run: (fn) => withContext(pool, { userId, businessId }, fn),
        audit: (c, input) => ledger.append(c, businessId, actor, input),
      };
      next();
    } catch (e) {
      next(e);
    }
  };

  function route(method: RouteSpec['method'], path: string, permission: Permission | null, ...handlers: RequestHandler[]) {
    ROUTE_REGISTRY.push({ method, path, permission });
    router[method](path, ensureAccess(permission), ...handlers);
  }

  return { router, route };
}
