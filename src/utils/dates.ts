/**
 * One way to show dates and schedules across the app:
 *   formatDate('2025-05-11')        → "11 May 2025"
 *   formatDate('2025-05-11', false) → "11 May"
 *   formatDueRelative(4)            → "Due in 4 days"
 *   formatFrequency('EVENT_BASED')  → "Event-based"
 *
 * Plain dates ("2025-05-11") are calendar days, not instants, so they are
 * shown as written whatever the device's time zone; timestamps are shown in
 * local time.
 */
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export function formatDate(value: string | Date | null | undefined, withYear = true): string {
  if (value === null || value === undefined || value === '') return '';
  const isDateOnly = typeof value === 'string' && DATE_ONLY.test(value);
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return typeof value === 'string' ? value : '';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    ...(withYear ? { year: 'numeric' as const } : {}),
    ...(isDateOnly ? { timeZone: 'UTC' } : {})
  });
}

/** "11 May 2025, 3:42 pm" for timestamps (activity, uploads). */
export function formatDateTime(value: string | Date | null | undefined): string {
  if (value === null || value === undefined || value === '') return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return typeof value === 'string' ? value : '';
  return `${formatDate(d)}, ${d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}`;
}

/** Days until a deadline, in words. Negative means overdue. */
export function formatDueRelative(days: number): string {
  if (days < 0) return `${Math.abs(days)} day${days === -1 ? '' : 's'} overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `Due in ${days} days`;
}

/** "MONTHLY" → "Monthly", "EVENT_BASED" → "Event-based", "ONE_TIME" → "One-time". */
export function formatFrequency(value: string | null | undefined): string {
  if (!value) return '';
  const words = value.toLowerCase().split('_').filter(Boolean);
  if (words.length === 0) return '';
  const text = words.join(words.length === 2 && ['based', 'time'].includes(words[1]) ? '-' : ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}
