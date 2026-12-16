import { describe, it, expect } from 'vitest';
import { complianceService } from './complianceService';
import { ComplianceItem, ComplianceStatus } from '../types';

const item = (overrides: Partial<ComplianceItem>): ComplianceItem => ({
  id: 'c1',
  businessId: 'b1',
  procedureId: 'p1',
  name: 'GSTR-1 Outward Supplies Return',
  code: 'GSTR-1',
  category: 'GST',
  status: 'UPCOMING',
  dueDate: '2025-05-11',
  daysRemaining: 2,
  frequency: 'MONTHLY',
  priority: 'HIGH',
  reasonApplicable: 'GST registered business',
  requiredInformation: [],
  requiredDocuments: [],
  statutoryAuthority: 'GSTN',
  officialSource: { actName: 'CGST Act 2017', sectionOrRule: 'Section 37', summary: '' },
  workflowSteps: [],
  ...overrides
});

const withStatuses = (...statuses: ComplianceStatus[]) =>
  statuses.map((status, i) => item({ id: `c${i}`, status }));

describe('complianceService.calculateComplianceHealth', () => {
  it('scores an empty register as fully healthy', () => {
    expect(complianceService.calculateComplianceHealth([])).toEqual({
      score: 100, overdueCount: 0, dueSoonCount: 0, upcomingCount: 0, completedCount: 0
    });
  });

  it('deducts 22 per overdue and 4 per due-soon item', () => {
    const result = complianceService.calculateComplianceHealth(withStatuses('OVERDUE', 'DUE_SOON', 'DUE_SOON', 'UPCOMING', 'COMPLETED'));
    expect(result).toEqual({ score: 100 - 22 - 8, overdueCount: 1, dueSoonCount: 2, upcomingCount: 1, completedCount: 1 });
  });

  it('never drops below a floor of 10', () => {
    const result = complianceService.calculateComplianceHealth(withStatuses('OVERDUE', 'OVERDUE', 'OVERDUE', 'OVERDUE', 'OVERDUE'));
    expect(result.score).toBe(10);
  });
});

describe('complianceService.filterCompliances', () => {
  const items = [
    item({ id: 'gst', code: 'GSTR-1', category: 'GST', status: 'OVERDUE' }),
    item({ id: 'tds', code: 'TDS-281', name: 'TDS Monthly Deposit', category: 'INCOME_TAX', status: 'DUE_SOON', statutoryAuthority: 'Income Tax Department' }),
    item({ id: 'aoc', code: 'AOC-4', name: 'MCA Form AOC-4', category: 'MCA', status: 'COMPLETED', statutoryAuthority: 'Ministry of Corporate Affairs' })
  ];
  const ids = (list: ComplianceItem[]) => list.map(c => c.id);

  it('returns everything for ALL/ALL with no query', () => {
    expect(ids(complianceService.filterCompliances(items, 'ALL', 'ALL'))).toEqual(['gst', 'tds', 'aoc']);
  });

  it('filters by status and category together', () => {
    expect(ids(complianceService.filterCompliances(items, 'DUE_SOON', 'ALL'))).toEqual(['tds']);
    expect(ids(complianceService.filterCompliances(items, 'ALL', 'MCA'))).toEqual(['aoc']);
    expect(ids(complianceService.filterCompliances(items, 'OVERDUE', 'MCA'))).toEqual([]);
  });

  it('searches name, code and authority case-insensitively', () => {
    expect(ids(complianceService.filterCompliances(items, 'ALL', 'ALL', 'aoc'))).toEqual(['aoc']);
    expect(ids(complianceService.filterCompliances(items, 'ALL', 'ALL', 'income tax'))).toEqual(['tds']);
  });
});
