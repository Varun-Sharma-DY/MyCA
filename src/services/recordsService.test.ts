import { describe, it, expect } from 'vitest';
import { recordsService } from './recordsService';
import { EXPECTED_PERIOD_CHECKLIST } from '../api/mockData/sampleBusinessRecords';
import { BusinessRecordItem, RecordCategory } from '../types';

const record = (overrides: Partial<BusinessRecordItem>): BusinessRecordItem => ({
  id: 'r1',
  businessId: 'b1',
  name: 'Record',
  category: 'BANK_RECORDS',
  subcategory: '',
  period: { id: 'p', label: 'April 2026', code: '2026-04', financialYear: 'FY 2026-27', startDate: '2026-04-01', endDate: '2026-04-30' },
  accountSource: 'HDFC Bank',
  format: 'PDF',
  fileSizeFormatted: '1 KB',
  sha256Hash: '',
  status: 'PROCESSED',
  version: 1,
  isCurrentVersion: true,
  userConfirmedAccuracy: true,
  uploadedByUserName: 'Test',
  uploadDate: '2026-04-30',
  storageRefKey: '',
  trustLevel: 'USER_PROVIDED',
  tags: [],
  ...overrides
});

const mandatory = EXPECTED_PERIOD_CHECKLIST.filter(c => c.isMandatory);

describe('recordsService.calculatePeriodCompleteness', () => {
  it('reports 0% and every mandatory item missing when nothing is uploaded', () => {
    expect(recordsService.calculatePeriodCompleteness([])).toEqual({
      percentage: 0,
      totalExpected: mandatory.length,
      receivedCount: 0,
      needsReviewCount: 0,
      missingCount: mandatory.length
    });
  });

  it('reports 100% when every mandatory category has a current, accepted record', () => {
    const records = mandatory.map((m, i) => record({ id: `r${i}`, category: m.category as RecordCategory }));
    const result = recordsService.calculatePeriodCompleteness(records);
    expect(result.percentage).toBe(100);
    expect(result.missingCount).toBe(0);
  });

  it('ignores superseded and needs-review records when checking coverage', () => {
    const records = [
      record({ id: 'old', category: 'BANK_RECORDS', status: 'SUPERSEDED', isCurrentVersion: false }),
      record({ id: 'review', category: 'SALES_RECORDS', status: 'NEEDS_REVIEW' })
    ];
    const result = recordsService.calculatePeriodCompleteness(records);
    expect(result.percentage).toBe(0);
    expect(result.receivedCount).toBe(1);
    expect(result.needsReviewCount).toBe(1);
  });
});
