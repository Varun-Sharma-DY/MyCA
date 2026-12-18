import type { RequestHandler } from 'express';
import { z } from 'zod';
import type { createTenantRouter } from '../authz/tenant.js';
import type { Ledger } from '../audit/ledger.js';
import { success } from '../errors.js';
import { validate } from '../validate.js';

const CATEGORIES = ['PROFILE', 'RECORDS', 'COMPLIANCE', 'WORKFLOW', 'RECONCILIATION', 'ACCESS', 'OVERRIDE', 'NOTICES', 'SETTINGS', 'DATA', 'SECURITY'] as const;
const handler = (fn: RequestHandler): RequestHandler => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const query = z.object({
  category: z.enum(CATEGORIES).optional(),
  actor: z.string().trim().max(100).optional(),
  q: z.string().trim().max(100).optional(),
  from: z.string().datetime({ offset: true }).optional(),
  to: z.string().datetime({ offset: true }).optional(),
  afterSequence: z.coerce.number().int().min(0).optional(),
  limit: z.coerce.number().int().min(1).max(1000).optional(),
});

export function registerAuditRoutes(tenant: ReturnType<typeof createTenantRouter>, ledger: Ledger) {
  tenant.route('get', '/audit', 'audit.view', validate({ query }), handler(async (req, res) => {
    const t = req.tenant!;
    res.json(success(await t.run((c) => ledger.list(c, t.businessId, req.query as never))));
  }));

  tenant.route('get', '/audit/verify', 'audit.view', handler(async (req, res) => {
    const t = req.tenant!;
    res.json(success(await t.run((c) => ledger.verify(c, t.businessId))));
  }));
}
