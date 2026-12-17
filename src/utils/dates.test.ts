import { describe, expect, it } from 'vitest';
import { formatDate, formatDueRelative, formatFrequency } from './dates';

describe('date and schedule wording', () => {
  it('shows calendar dates as written, with or without the year', () => {
    expect(formatDate('2025-05-11')).toBe('11 May 2025');
    expect(formatDate('2025-05-11', false)).toBe('11 May');
    expect(formatDate('')).toBe('');
    expect(formatDate('not a date')).toBe('not a date');
  });

  it('describes how far away a deadline is', () => {
    expect(formatDueRelative(-1)).toBe('1 day overdue');
    expect(formatDueRelative(-3)).toBe('3 days overdue');
    expect(formatDueRelative(0)).toBe('Due today');
    expect(formatDueRelative(1)).toBe('Due tomorrow');
    expect(formatDueRelative(9)).toBe('Due in 9 days');
  });

  it('turns schedule codes into words', () => {
    expect(formatFrequency('MONTHLY')).toBe('Monthly');
    expect(formatFrequency('EVENT_BASED')).toBe('Event-based');
    expect(formatFrequency('ONE_TIME')).toBe('One-time');
    expect(formatFrequency('HALF_YEARLY')).toBe('Half yearly');
  });
});

import { formatCode } from './labels';
describe('codes as words', () => {
  it('keeps acronyms and sentence-cases the rest', () => {
    expect(formatCode('INCOME_TAX')).toBe('Income tax');
    expect(formatCode('GST')).toBe('GST');
    expect(formatCode('PAYROLL')).toBe('Payroll');
    expect(formatCode('MCA')).toBe('MCA');
  });
});
