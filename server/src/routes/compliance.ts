import type { RequestHandler } from 'express';
import { z } from 'zod';
import { SAMPLE_COMPLIANCES } from '../../../src/api/mockData/sampleCompliances.js';
import type { createTenantRouter } from '../authz/tenant.js';
import type { Config } from '../config.js';
import { addDays, COMPLIANCE_COLUMNS, daysBetween, effectiveStatus, istToday, refreshHealth, toComplianceDto } from '../domain/compliance.js';
import { HttpError, success } from '../errors.js';
import { validate } from '../validate.js';

const handler = (fn: RequestHandler): RequestHandler => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const idParams = z.object({ id: z.string().min(1).max(80).regex(/^[\w.-]+$/) });
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the form YYYY-MM-DD');

const completionBody = z.object({
  filingDate: date,
  acknowledgementNumber: z.string('Reference number is required').trim().min(1, 'Reference number is required').max(60),
  challanNumber: z.string().trim().max(60).optional(),
  challanAmount: z.number().min(0).max(1e13).optional(),
  supportingDocumentIds: z.array(z.string().min(1).max(80)).max(50).default([]),
  notes: z.string().trim().max(1000).optional(),
  // The user's own statement. MyCA never files anything; this records that the user says they did.
  attestation: z.string('Please confirm in your own words that you completed this').trim().min(10, 'Please confirm in your own words that you completed this').max(500),
});

const COMPANY_TYPES = ['PRIVATE_LIMITED', 'PUBLIC_LIMITED', 'ONE_PERSON_COMPANY', 'SECTION_8', 'LLP'];

export function registerComplianceRoutes(tenant: ReturnType<typeof createTenantRouter>, config: Config) {
  tenant.route('get', '/compliances', 'compliance.view', handler(async (req, res) => {
    const t = req.tenant!;
    const today = istToday();
    const rows = await t.run(async (c) =>
      (await c.query(`SELECT ${COMPLIANCE_COLUMNS} FROM compliance_items WHERE business_id = $1 ORDER BY due_date, code`, [t.businessId])).rows);
    res.json(success(rows.map((r) => toComplianceDto(r, today))));
  }));

  // Not under /compliances/:id so "starter-set" is never read as an id
  tenant.route('post', '/compliances/starter-set', 'business.edit_profile', handler(async (req, res) => {
    const t = req.tenant!;
    if (!config.ENABLE_STARTER_SET) throw new HttpError(404, 'Route not found: POST /compliances/starter-set');
    const today = istToday();
    const created = await t.run(async (c) => {
      const biz = (await c.query(`SELECT entity_type, registrations, financial_profile FROM businesses WHERE id = $1 FOR UPDATE`, [t.businessId])).rows[0];
      if (!biz) throw new HttpError(404, 'Business not found.');
      const existing = (await c.query(`SELECT 1 FROM compliance_items WHERE business_id = $1 LIMIT 1`, [t.businessId])).rowCount;
      if (existing) throw new HttpError(409, 'This business already has obligations listed.');
      // Demo scaffold. Applicability here is a few plain conditions on the profile; it is NOT the verified rule engine (plan N1).
      const offset = daysBetween('2025-05-09', today);
      const templates = SAMPLE_COMPLIANCES.filter((x) => x.businessId === 'biz_sharma_eng_01').filter((x) => {
        if (x.category === 'GST') return !!biz.registrations.gstin;
        if (x.category === 'PAYROLL') return (biz.financial_profile.employeeCount ?? 0) > 0;
        if (x.category === 'MCA') return COMPANY_TYPES.includes(biz.entity_type);
        if (/^TDS/i.test(x.code)) return !!biz.registrations.tan;
        return true;
      });
      for (const x of templates) {
        const { id: _id, businessId: _b, procedureId, code, name, category, status, dueDate, frequency, priority, relevantPeriod, daysRemaining: _d, filedAt: _f,
                acknowledgementNumber: _a, challanNumber: _c, filedBy: _fb, verifiedByCa: _v, ...rest } = x;
        const due = addDays(dueDate, offset);
        const stored = status === 'COMPLETED' ? 'UPCOMING' : status;
        await c.query(
          `INSERT INTO compliance_items (id, business_id, procedure_id, code, name, category, status, due_date, frequency, priority, period_code, period_label, data)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
          [`cmp_${crypto.randomUUID()}`, t.businessId, procedureId, code, name, category, effectiveStatus(stored, due, today), due, frequency, priority,
           relevantPeriod?.code ?? null, relevantPeriod?.label ?? null, rest],
        );
      }
      await refreshHealth(c, t.businessId, today);
      await t.audit(c, {
        action: 'WORKFLOW_ACTION', entity: { type: 'COMPLIANCE', id: t.businessId, label: 'Obligations list' },
        summary: `Created the starter obligations list (${templates.length} items) from MyCA's demo templates.`, context: 'Compliance', source: 'SYSTEM',
      });
      return templates.length;
    });
    res.status(201).json(success({ created }, 201, 'Starter obligations created from demo templates. Rule-based applicability is not enabled yet.'));
  }));

  tenant.route('get', '/compliances/:id', 'compliance.view', validate({ params: idParams }), handler(async (req, res) => {
    const t = req.tenant!;
    const row = await t.run(async (c) =>
      (await c.query(`SELECT ${COMPLIANCE_COLUMNS} FROM compliance_items WHERE business_id = $1 AND id = $2`, [t.businessId, req.params.id])).rows[0]);
    if (!row) throw new HttpError(404, 'Compliance procedure not found');
    res.json(success(toComplianceDto(row, istToday())));
  }));

  tenant.route('get', '/compliances/:id/completions', 'compliance.view', validate({ params: idParams }), handler(async (req, res) => {
    const t = req.tenant!;
    const rows = await t.run(async (c) =>
      (await c.query(
        `SELECT id, compliance_id, compliance_code, compliance_name, period_code, period_label, completed_on::text AS completed_on, recorded_at, recorded_by_name,
                reference_number, challan_number, amount_paid, notes, linked_record_ids, evidence, user_attestation
         FROM workflow_completions WHERE business_id = $1 AND compliance_id = $2 ORDER BY recorded_at DESC`,
        [t.businessId, req.params.id],
      )).rows);
    res.json(success(rows.map((r) => ({
      id: r.id, businessId: t.businessId, complianceId: r.compliance_id, complianceCode: r.compliance_code, complianceName: r.compliance_name,
      periodCode: r.period_code ?? undefined, periodLabel: r.period_label ?? undefined, completedOn: r.completed_on, recordedAt: r.recorded_at.toISOString(),
      recordedBy: r.recorded_by_name, referenceNumber: r.reference_number, challanNumber: r.challan_number ?? undefined, amountPaid: r.amount_paid ?? undefined,
      notes: r.notes ?? undefined, linkedRecordIds: r.linked_record_ids, evidence: r.evidence, userAttestation: r.user_attestation,
    }))));
  }));

  // The user records that THEY completed something. MyCA submits nothing to any authority.
  tenant.route('post', '/compliances/:id/completion', 'compliance.record_completion', validate({ params: idParams, body: completionBody }), handler(async (req, res) => {
    const t = req.tenant!;
    const b = req.body as z.infer<typeof completionBody>;
    const today = istToday();
    if (b.filingDate > today) throw new HttpError(422, 'Please check the highlighted fields.', { filingDate: 'The completion date cannot be in the future' });
    const dto = await t.run(async (c) => {
      const item = (await c.query(`SELECT ${COMPLIANCE_COLUMNS} FROM compliance_items WHERE business_id = $1 AND id = $2 FOR UPDATE`, [t.businessId, req.params.id])).rows[0];
      if (!item) throw new HttpError(404, 'Compliance procedure not found');
      if (item.status === 'COMPLETED') throw new HttpError(409, 'A completion has already been recorded for this obligation.');
      if (item.status === 'NOT_APPLICABLE') throw new HttpError(409, 'This obligation is marked as not applicable.');
      if (b.supportingDocumentIds.length) {
        const found = (await c.query(`SELECT id FROM records WHERE business_id = $1 AND id = ANY($2)`, [t.businessId, b.supportingDocumentIds])).rows.map((r) => r.id);
        const unknown = b.supportingDocumentIds.filter((x) => !found.includes(x));
        if (unknown.length) throw new HttpError(422, 'Please check the highlighted fields.', { supportingDocumentIds: 'One or more records were not found in this business' });
      }
      const previous = effectiveStatus(item.status, item.due_date, today);
      await c.query(
        `INSERT INTO workflow_completions (business_id, compliance_id, compliance_code, compliance_name, period_code, period_label, completed_on, recorded_by_user_id,
                                           recorded_by_name, reference_number, challan_number, amount_paid, notes, linked_record_ids, user_attestation)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
        [t.businessId, item.id, item.code, item.name, item.period_code, item.period_label, b.filingDate, t.userId, t.userName, b.acknowledgementNumber,
         b.challanNumber ?? null, b.challanAmount ?? null, b.notes ?? null, b.supportingDocumentIds, b.attestation],
      );
      await c.query(
        `UPDATE compliance_items SET status = 'COMPLETED', filed_at = $3, acknowledgement_number = $4, challan_number = $5, filed_by = $6, verified_by_ca = false, updated_at = now()
         WHERE business_id = $1 AND id = $2`,
        [t.businessId, item.id, `${b.filingDate}T00:00:00+05:30`, b.acknowledgementNumber, b.challanNumber ?? null, t.userName],
      );
      await t.audit(c, {
        action: 'WORKFLOW_ACTION', entity: { type: 'COMPLIANCE', id: item.id, label: item.name },
        summary: `${t.userName} recorded that ${item.name} was completed on ${b.filingDate} (reference ${b.acknowledgementNumber}). MyCA did not submit it.`,
        newValue: { completedOn: b.filingDate, referenceNumber: b.acknowledgementNumber, linkedRecords: b.supportingDocumentIds.length }, context: 'Compliance workflow',
      });
      await t.audit(c, {
        action: 'COMPLIANCE_STATUS_CHANGED', entity: { type: 'COMPLIANCE', id: item.id, label: item.name },
        summary: `${item.name} status changed from ${previous} to COMPLETED.`, previousValue: { status: previous }, newValue: { status: 'COMPLETED' }, context: 'Compliance workflow',
      });
      await refreshHealth(c, t.businessId, today);
      const row = (await c.query(`SELECT ${COMPLIANCE_COLUMNS} FROM compliance_items WHERE business_id = $1 AND id = $2`, [t.businessId, item.id])).rows[0];
      return toComplianceDto(row, today);
    });
    res.json(success(dto, 200, 'Completion recorded in your compliance register (submitted by you, not by MyCA).'));
  }));

  tenant.route('get', '/calendar', 'compliance.view', handler(async (req, res) => {
    const t = req.tenant!;
    const today = istToday();
    const rows = await t.run(async (c) =>
      (await c.query(`SELECT ${COMPLIANCE_COLUMNS} FROM compliance_items WHERE business_id = $1 AND status <> 'NOT_APPLICABLE' ORDER BY due_date, code`, [t.businessId])).rows);
    res.json(success(rows.map((r) => {
      const d = r.data ?? {};
      return {
        id: `cal_${r.id}`, complianceId: r.id, businessId: r.business_id, title: r.name, code: r.code, category: r.category, dueDate: r.due_date,
        daysRemaining: daysBetween(today, r.due_date), frequency: r.frequency, status: effectiveStatus(r.status, r.due_date, today), priority: r.priority,
        statutoryAuthority: d.statutoryAuthority ?? '', recordCollectionCadence: d.recordCollectionCadence, isRecurring: d.isRecurring, nextOccurrenceDate: d.nextOccurrenceDate,
        hasGovernmentExtension: d.hasGovernmentExtension, originalDueDate: d.originalDueDate, extensionNoticeRef: d.extensionNoticeRef,
      };
    })));
  }));
}
