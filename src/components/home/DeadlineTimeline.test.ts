import { describe, it, expect } from 'vitest';
import { bucketTimeline, buildTimeline, TIMELINE_DAYS } from './DeadlineTimeline';
import type { ComplianceItem } from '../../types';

const item = (over: Partial<ComplianceItem>): ComplianceItem => ({
  id: 'c', businessId: 'b', procedureId: 'p', name: 'Obligation', code: 'X', category: 'GST', status: 'UPCOMING',
  dueDate: '2025-05-20', daysRemaining: 11, frequency: 'MONTHLY', priority: 'HIGH', reasonApplicable: '',
  requiredInformation: [], requiredDocuments: [], statutoryAuthority: '',
  officialSource: { actName: '', sectionOrRule: '', summary: '' }, workflowSteps: [],
  ...over
});

describe('deadline timeline', () => {
  it('leaves out completed, not-applicable and far-off obligations, soonest first', () => {
    const entries = buildTimeline([
      item({ id: 'later', daysRemaining: 30 }),
      item({ id: 'done', status: 'COMPLETED' }),
      item({ id: 'na', status: 'NOT_APPLICABLE' }),
      item({ id: 'far', daysRemaining: TIMELINE_DAYS + 1 }),
      item({ id: 'late', status: 'OVERDUE', daysRemaining: -2 })
    ], []);
    expect(entries.map(e => e.id)).toEqual(['late', 'later']);
    expect(entries[0].tone).toBe('overdue');
  });

  it('puts overdue items first and groups the rest by week', () => {
    const buckets = bucketTimeline(
      buildTimeline([item({ id: 'a', daysRemaining: -1, status: 'OVERDUE' }), item({ id: 'b', daysRemaining: 6 }), item({ id: 'c', daysRemaining: 7 })], []),
      new Date('2025-05-09T00:00:00Z')
    );
    expect(buckets[0].entries.map(e => e.id)).toEqual(['a']);
    expect(buckets[1].entries.map(e => e.id)).toEqual(['b']);
    expect(buckets[2].entries.map(e => e.id)).toEqual(['c']);
  });
});
