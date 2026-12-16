import { APP_CONFIG, isDemoMode } from '../config/appConfig';

const MS_PER_DAY = 86_400_000;

/** "Today" for deadline maths. Fixed in demo mode so seeded deadlines stay realistic; the real date otherwise. */
export function getReferenceDate(): Date {
  return isDemoMode() ? new Date(`${APP_CONFIG.demoReferenceDate}T00:00:00Z`) : new Date();
}

/** Whole days from `from` to `to` (negative when `to` is in the past), by calendar date. */
export function daysBetween(from: Date | string, to: Date | string): number {
  const a = new Date(from);
  const b = new Date(to);
  const ua = Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate());
  const ub = Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate());
  return Math.round((ub - ua) / MS_PER_DAY);
}

export function daysFromToday(date: Date | string): number {
  return daysBetween(getReferenceDate(), date);
}
