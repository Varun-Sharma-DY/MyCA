import { describe, it, expect, beforeEach } from 'vitest';
import { recordsService } from './recordsService';
import { setSessionActor } from './sessionActor';
import { installStorageStub } from '../test/storageStub';

const payload = {
  businessId: 'biz_test',
  name: 'statement.csv',
  category: 'BANK_RECORDS' as const,
  subcategory: 'Primary Current Account Statement',
  period: { id: 'p', label: 'April 2026', code: '2026-04', financialYear: 'FY 2026-27', startDate: '2026-04-01', endDate: '2026-04-30' },
  accountSource: 'Test Bank',
  format: 'CSV' as const,
  fileSizeFormatted: '1 KB',
  userConfirmedAccuracy: true,
  uploadedByUserName: 'Test Owner'
};

describe('recordsService.uploadRecord fingerprint', () => {
  beforeEach(() => {
    installStorageStub();
    setSessionActor({ userId: 'usr_test', name: 'Test Owner', role: 'OWNER', businessId: 'biz_test' });
  });

  it('stores the fingerprint it is given, on the record and its audit event', async () => {
    const hash = 'a'.repeat(64);
    const { record } = await recordsService.uploadRecord({ ...payload, sha256Hash: hash });
    expect(record.sha256Hash).toBe(hash);
    const events = await recordsService.getAuditEvents('biz_test');
    expect(events.find(e => e.recordId === record.id && e.eventType === 'RECORD_UPLOADED')?.metadataHash).toBe(hash);
  });

  it('never invents a fingerprint when none was computed', async () => {
    const { record } = await recordsService.uploadRecord({ ...payload, sha256Hash: null });
    expect(record.sha256Hash).toBe('');
  });
});
