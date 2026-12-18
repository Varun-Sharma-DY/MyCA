import type { RequestHandler, Router } from 'express';
import type pg from 'pg';
import type { Ledger } from '../audit/ledger.js';
import { requireAuth } from '../auth/middleware.js';
import type { AuthService } from '../auth/service.js';
import { createTenantRouter, resolveBusinessAccess } from '../authz/tenant.js';
import { maskIdentifier, permissionsForRole, roleHasPermission, type UserRole } from '../authz/policy.js';
import type { Config } from '../config.js';
import { withContext } from '../db.js';
import { businessInputSchema, businessPatchSchema, createBusiness, profileCompleteness } from '../domain/business.js';
import { HttpError, success } from '../errors.js';
import { validate } from '../validate.js';
import { registerActivityRoutes } from './activity.js';
import { registerAuditRoutes } from './audit.js';
import { registerComplianceRoutes } from './compliance.js';

const BUSINESS_COLUMNS = `id, legal_name, trade_name, entity_type, incorporation_date::text AS incorporation_date, registrations, operations,
  financial_profile, profile_completion_percentage, compliance_health_score, missing_recommendations, created_at, updated_at`;

/** Mirrors the client's `Business` (src/types/business.ts). Identifiers are masked for roles without business.view_identifiers. */
export function toBusinessDto(row: Record<string, any>, role: UserRole, members: unknown[] = []) {
  const canSeeIds = roleHasPermission(role, 'business.view_identifiers');
  const registrations = canSeeIds
    ? row.registrations
    : Object.fromEntries(Object.entries(row.registrations ?? {}).map(([k, v]) => [k, typeof v === 'string' ? maskIdentifier(v) : v]));
  return {
    id: row.id,
    legalName: row.legal_name,
    tradeName: row.trade_name,
    entityType: row.entity_type,
    incorporationDate: row.incorporation_date ?? '',
    registrations,
    operations: row.operations,
    financialProfile: row.financial_profile,
    profileCompletionPercentage: row.profile_completion_percentage,
    missingRecommendations: row.missing_recommendations,
    members,
    complianceHealthScore: row.compliance_health_score,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

/** Loads one business inside an already-open request transaction. Members are included only for roles that may see them. */
export async function loadBusinessDto(c: pg.PoolClient, businessId: string, role: UserRole, includeMembers = roleHasPermission(role, 'users.view')) {
  const b = (await c.query(`SELECT ${BUSINESS_COLUMNS} FROM businesses WHERE id = $1`, [businessId])).rows[0];
  if (!b) return null;
  let members: unknown[] = [];
  if (includeMembers && roleHasPermission(role, 'users.view')) {
    members = (await c.query(
      `SELECT user_id, full_name, email, role, joined_at FROM memberships WHERE business_id = $1 AND status = 'ACTIVE' ORDER BY joined_at NULLS LAST`,
      [businessId],
    )).rows.map((m) => ({ userId: m.user_id, fullName: m.full_name, email: m.email, role: m.role, joinedAt: m.joined_at?.toISOString() }));
  }
  return toBusinessDto(b, role, members);
}

const handler = (fn: RequestHandler): RequestHandler => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function registerBusinessRoutes(api: Router, pool: pg.Pool, ledger: Ledger, config: Config, auth: AuthService) {
  // Businesses the signed-in user can act in now (row-level security decides; role comes from their own membership row).
  api.get('/businesses', requireAuth, handler(async (req, res) => {
    const out = await withContext(pool, { userId: req.auth!.userId }, async (c) => {
      const { rows } = await c.query(
        `SELECT b.id, b.legal_name, b.trade_name, b.entity_type, b.incorporation_date::text AS incorporation_date, b.registrations, b.operations,
                b.financial_profile, b.profile_completion_percentage, b.compliance_health_score, b.missing_recommendations,
                b.created_at, b.updated_at, m.role AS my_role
         FROM businesses b JOIN memberships m ON m.business_id = b.id AND m.user_id = $1
         WHERE m.status = 'ACTIVE' AND (m.access_expires_at IS NULL OR m.access_expires_at >= current_date)
         ORDER BY (m.role = 'OWNER') DESC, b.created_at`,
        [req.auth!.userId],
      );
      // The "external professionals" switch lives in the business's preferences, which cannot be read before a business is
      // chosen, so it is checked here per business instead of in the list query.
      const visible: typeof rows = [];
      for (const r of rows) {
        if (r.my_role !== 'EXTERNAL_CA' || (await resolveBusinessAccess(pool, req.auth!.userId, r.id)).kind === 'OK') visible.push(r);
      }
      return visible.map((r) => toBusinessDto(r, r.my_role));
    });
    res.json(success(out));
  }));

  api.post('/businesses', requireAuth, validate({ body: businessInputSchema }), handler(async (req, res) => {
    const user = await auth.loadUser(req.auth!.userId);
    if (!user) throw new HttpError(401, 'Authentication required.');
    const id = await createBusiness(pool, ledger, { id: user.id, name: user.fullName }, req.body);
    const dto = await withContext(pool, { userId: user.id, businessId: id }, (c) => loadBusinessDto(c, id, 'OWNER', true));
    res.status(201).json(success(dto, 201, 'Business registered successfully'));
  }));

  const tenant = createTenantRouter(pool, ledger);

  tenant.route('get', '/', null, handler(async (req, res) => {
    const t = req.tenant!;
    const dto = await t.run((c) => loadBusinessDto(c, t.businessId, t.role));
    if (!dto) throw new HttpError(404, 'Business not found.');
    res.json(success(dto));
  }));

  tenant.route('patch', '/', 'business.edit_profile', validate({ body: businessPatchSchema }), handler(async (req, res) => {
    const t = req.tenant!;
    const patch = req.body as Record<string, any>;
    const dto = await t.run(async (c) => {
      const cur = (await c.query(`SELECT ${BUSINESS_COLUMNS} FROM businesses WHERE id = $1 FOR UPDATE`, [t.businessId])).rows[0];
      if (!cur) throw new HttpError(404, 'Business not found.');
      const merged = {
        legalName: patch.legalName ?? cur.legal_name,
        tradeName: patch.tradeName ?? cur.trade_name,
        entityType: patch.entityType ?? cur.entity_type,
        incorporationDate: patch.incorporationDate ?? cur.incorporation_date ?? undefined,
        registrations: { ...cur.registrations, ...patch.registrations },
        operations: { ...cur.operations, ...patch.operations },
        financialProfile: { ...cur.financial_profile, ...patch.financialProfile },
      };
      // The merged result must still be a complete, valid profile.
      const check = businessInputSchema.safeParse(merged);
      if (!check.success) {
        throw new HttpError(422, 'Please check the highlighted fields.', Object.fromEntries(check.error.issues.map((i) => [i.path[i.path.length - 1]?.toString() ?? '_', i.message])));
      }
      const full = check.data;
      const done = profileCompleteness({ ...full, incorporationDate: full.incorporationDate ?? null });
      await c.query(
        `UPDATE businesses SET legal_name = $2, trade_name = $3, entity_type = $4, incorporation_date = $5, registrations = $6, operations = $7, financial_profile = $8,
                profile_completion_percentage = $9, missing_recommendations = $10, updated_at = now() WHERE id = $1`,
        [t.businessId, full.legalName, full.tradeName || full.legalName, full.entityType, full.incorporationDate ?? null, full.registrations, full.operations, full.financialProfile,
         done.percentage, JSON.stringify(done.missing)],
      );
      // The ledger records WHICH fields changed, never their values: identifiers and addresses do not belong in a permanent record.
      const changed = [
        ...['legalName', 'tradeName', 'entityType', 'incorporationDate'].filter((k) => patch[k] !== undefined),
        ...['registrations', 'operations', 'financialProfile'].flatMap((g) => Object.keys(patch[g] ?? {}).map((k) => `${g}.${k}`)),
      ];
      await t.audit(c, {
        action: 'PROFILE_UPDATED', entity: { type: 'BUSINESS', id: t.businessId, label: full.legalName },
        summary: `${t.userName} updated the business profile (${changed.join(', ')}).`, newValue: { fields: changed }, context: 'Business profile',
      });
      return loadBusinessDto(c, t.businessId, t.role);
    });
    res.json(success(dto, 200, 'Profile updated successfully'));
  }));

  tenant.route('get', '/access', null, (req, res) => {
    const t = req.tenant!;
    res.json(success({ role: t.role, status: 'ACTIVE', permissions: permissionsForRole(t.role) }));
  });

  tenant.route('get', '/members', 'users.view', handler(async (req, res) => {
    const t = req.tenant!;
    const rows = await t.run(async (c) =>
      (await c.query(
        `SELECT id, business_id, user_id, email, full_name, role, status, invited_by, invited_at, joined_at, access_expires_at::text AS access_expires_at, note
         FROM memberships WHERE business_id = $1 ORDER BY joined_at NULLS LAST, id`,
        [t.businessId],
      )).rows);
    res.json(success(rows.map((m) => ({
      id: m.id, businessId: m.business_id, userId: m.user_id ?? undefined, email: m.email, fullName: m.full_name, role: m.role, status: m.status,
      invitedBy: m.invited_by ?? undefined, invitedAt: m.invited_at?.toISOString(), joinedAt: m.joined_at?.toISOString(),
      accessExpiresAt: m.access_expires_at ?? undefined, note: m.note ?? undefined,
    }))));
  }));

  tenant.route('get', '/preferences', null, handler(async (req, res) => {
    const t = req.tenant!;
    const data = await t.run(async (c) => (await c.query(`SELECT data FROM business_preferences WHERE business_id = $1`, [t.businessId])).rows[0]?.data ?? null);
    res.json(success(data));
  }));

  registerComplianceRoutes(tenant, config);
  registerActivityRoutes(tenant);
  registerAuditRoutes(tenant, ledger);
  api.use('/businesses/:businessId', tenant.router);
}
