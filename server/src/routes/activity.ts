import type { RequestHandler } from 'express';
import { z } from 'zod';
import type { createTenantRouter } from '../authz/tenant.js';
import { HttpError, success } from '../errors.js';
import { validate } from '../validate.js';

const handler = (fn: RequestHandler): RequestHandler => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const ACTIVITY_TYPE: Record<string, string> = {
  RECORD_UPLOADED: 'DOCUMENT_UPLOAD',
  PROFILE_UPDATED: 'PROFILE_UPDATE',
  WORKFLOW_ACTION: 'FILING',
  COMPLIANCE_STATUS_CHANGED: 'TASK_COMPLETED',
};

export function registerActivityRoutes(tenant: ReturnType<typeof createTenantRouter>) {
  // A readable feed derived from the ledger. Only business activity is shown: sign-ins, access changes and security
  // events stay in the full ledger, which needs audit.view.
  tenant.route('get', '/activity', 'compliance.view', handler(async (req, res) => {
    const t = req.tenant!;
    const rows = await t.run(async (c) =>
      (await c.query(
        `SELECT id, ts, actor_name, action, entity_label, summary FROM audit_log
         WHERE business_id = $1 AND category IN ('COMPLIANCE','WORKFLOW','RECORDS','PROFILE') ORDER BY sequence DESC LIMIT 20`,
        [t.businessId],
      )).rows);
    res.json(success(rows.map((r) => ({
      id: r.id, businessId: t.businessId, type: ACTIVITY_TYPE[r.action] ?? 'TASK_COMPLETED', title: r.entity_label, description: r.summary,
      timestamp: r.ts.toISOString(), userFullName: r.actor_name,
    }))));
  }));

  // Notifications belong to one person in one business.
  tenant.route('get', '/notifications', null, handler(async (req, res) => {
    const t = req.tenant!;
    const rows = await t.run(async (c) =>
      (await c.query(`SELECT id, title, message, type, read, link, created_at FROM notifications WHERE business_id = $1 AND user_id = $2 ORDER BY created_at DESC LIMIT 100`, [t.businessId, t.userId])).rows);
    res.json(success(rows.map((r) => ({ id: r.id, title: r.title, message: r.message, type: r.type, timestamp: r.created_at.toISOString(), read: r.read, ...(r.link ? { link: r.link } : {}) }))));
  }));

  tenant.route('post', '/notifications/:id/read', null, validate({ params: z.object({ id: z.string().min(1).max(80) }) }), handler(async (req, res) => {
    const t = req.tenant!;
    const n = await t.run(async (c) =>
      (await c.query(`UPDATE notifications SET read = true WHERE business_id = $1 AND user_id = $2 AND id = $3`, [t.businessId, t.userId, req.params.id])).rowCount);
    if (!n) throw new HttpError(404, 'Notification not found.');
    res.json(success({ success: true }));
  }));
}
