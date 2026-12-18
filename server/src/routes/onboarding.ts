import type { RequestHandler, Router } from 'express';
import type pg from 'pg';
import { z } from 'zod';
import type { Ledger } from '../audit/ledger.js';
import { requireAuth } from '../auth/middleware.js';
import type { AuthService } from '../auth/service.js';
import { withContext } from '../db.js';
import { createBusiness, draftToBusinessInput } from '../domain/business.js';
import { HttpError, success } from '../errors.js';
import { validate } from '../validate.js';
import { loadBusinessDto } from './businesses.js';

const handler = (fn: RequestHandler): RequestHandler => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const ENTITY = ['SALARIED_INDIVIDUAL', 'SOLE_PROPRIETORSHIP', 'PARTNERSHIP', 'LLP', 'PRIVATE_LIMITED', 'PUBLIC_LIMITED', 'ONE_PERSON_COMPANY', 'SECTION_8', 'TRUST_NGO', 'OTHER'] as const;
// Drafts are free-form wizard state; only the envelope is checked here, and the content is validated when onboarding completes.
const draftBody = z.object({ currentStep: z.number().int().min(0).max(50).default(0), entityType: z.enum(ENTITY) }).passthrough();

export function registerOnboardingRoutes(api: Router, pool: pg.Pool, ledger: Ledger, auth: AuthService) {
  const r = api;

  r.get('/onboarding/draft', requireAuth, handler(async (req, res) => {
    const row = (await pool.query(`SELECT data, current_step, updated_at FROM onboarding_drafts WHERE user_id = $1`, [req.auth!.userId])).rows[0];
    res.json(success(row ? { ...row.data, userId: req.auth!.userId, currentStep: row.current_step, lastSavedAt: row.updated_at.toISOString() } : null));
  }));

  r.put('/onboarding/draft', requireAuth, validate({ body: draftBody }), handler(async (req, res) => {
    const body = req.body as Record<string, unknown> & { currentStep: number; entityType: string };
    const { userId: _u, lastSavedAt: _l, ...data } = body;
    const { currentStep, entityType } = body;
    await pool.query(
      `INSERT INTO onboarding_drafts (user_id, current_step, entity_type, data, updated_at) VALUES ($1,$2,$3,$4, now())
       ON CONFLICT (user_id) DO UPDATE SET current_step = $2, entity_type = $3, data = $4, updated_at = now()`,
      [req.auth!.userId, currentStep, entityType, data],
    );
    res.json(success({ success: true }));
  }));

  r.post('/onboarding/complete', requireAuth, validate({ body: draftBody }), handler(async (req, res) => {
    const userId = req.auth!.userId;
    const user = await auth.loadUser(userId);
    if (!user) throw new HttpError(401, 'Authentication required to complete onboarding.');
    const input = draftToBusinessInput(req.body, user.fullName);
    const businessId = await createBusiness(pool, ledger, { id: userId, name: user.fullName }, input);
    await pool.query(`UPDATE users SET onboarding_completed = true, updated_at = now() WHERE id = $1`, [userId]);
    await pool.query(`DELETE FROM onboarding_drafts WHERE user_id = $1`, [userId]);
    const business = await withContext(pool, { userId, businessId }, (c) => loadBusinessDto(c, businessId, 'OWNER', true));
    res.status(201).json(success({ business, user: await auth.loadUser(userId) }, 201, 'Onboarding completed successfully'));
  }));
}
