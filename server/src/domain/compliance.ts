import type pg from 'pg';

/** Today's date in India (IST), as YYYY-MM-DD. Deadlines are dates in India, whatever the server's clock zone is. */
export function istToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(`${toIso}T00:00:00Z`) - Date.parse(`${fromIso}T00:00:00Z`)) / 86_400_000);
}

export function addDays(iso: string, days: number): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
}

type Status = 'OVERDUE' | 'DUE_SOON' | 'UPCOMING' | 'COMPLETED' | 'NEEDS_INFO' | 'NOT_APPLICABLE';

/** Open obligations change status with the calendar, so it is derived on read; no scheduled job is needed. */
export function effectiveStatus(stored: Status, dueDate: string, today: string): Status {
  if (stored !== 'OVERDUE' && stored !== 'DUE_SOON' && stored !== 'UPCOMING') return stored;
  const days = daysBetween(today, dueDate);
  return days < 0 ? 'OVERDUE' : days <= 7 ? 'DUE_SOON' : 'UPCOMING';
}

/**
 * A simple, explainable score of how the open obligations stand. It is not a legal determination.
 * Starts at 100; each overdue obligation costs 20 (max 60), each due soon costs 5 (max 15),
 * each needing information costs 10 (max 20). A business with no obligations listed scores 0, not 100,
 * because "nothing tracked" is not "all well".
 */
export function healthScore(statuses: Status[]): number {
  if (statuses.length === 0) return 0;
  const n = (s: Status) => statuses.filter((x) => x === s).length;
  return Math.max(0, 100 - Math.min(60, n('OVERDUE') * 20) - Math.min(15, n('DUE_SOON') * 5) - Math.min(20, n('NEEDS_INFO') * 10));
}

export function toComplianceDto(r: Record<string, any>, today: string) {
  return {
    ...r.data,
    id: r.id,
    businessId: r.business_id,
    procedureId: r.procedure_id,
    name: r.name,
    code: r.code,
    category: r.category,
    status: effectiveStatus(r.status, r.due_date, today),
    dueDate: r.due_date,
    daysRemaining: daysBetween(today, r.due_date),
    frequency: r.frequency,
    priority: r.priority,
    ...(r.period_code ? { relevantPeriod: { code: r.period_code, label: r.period_label } } : {}),
    ...(r.filed_at ? { filedAt: r.filed_at.toISOString() } : {}),
    ...(r.acknowledgement_number ? { acknowledgementNumber: r.acknowledgement_number } : {}),
    ...(r.challan_number ? { challanNumber: r.challan_number } : {}),
    ...(r.filed_by ? { filedBy: r.filed_by } : {}),
    verifiedByCa: r.verified_by_ca,
  };
}

export const COMPLIANCE_COLUMNS = `id, business_id, procedure_id, code, name, category, status, due_date::text AS due_date, frequency, priority, period_code, period_label,
  filed_at, acknowledgement_number, challan_number, filed_by, verified_by_ca, data`;

/** Recomputes and stores the health score for a business. Call inside the same transaction as the change that affects it. */
export async function refreshHealth(c: pg.PoolClient, businessId: string, today: string): Promise<number> {
  const { rows } = await c.query(`SELECT status, due_date::text AS due_date FROM compliance_items WHERE business_id = $1`, [businessId]);
  const score = healthScore(rows.map((r) => effectiveStatus(r.status, r.due_date, today)));
  await c.query(`UPDATE businesses SET compliance_health_score = $2, updated_at = now() WHERE id = $1`, [businessId, score]);
  return score;
}
