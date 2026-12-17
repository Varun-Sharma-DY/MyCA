import {
  BusinessRecordItem,
  RecordPeriod,
  RecordTransaction,
  ReconciliationStream,
  RecordScheduleConfig,
  RecordAuditEvent,
  TransactionLedgerCategory,
  RecordCategory
} from '../types';
import {
  RECORD_PERIODS,
  RECORD_CATEGORIES,
  SAMPLE_BUSINESS_RECORDS,
  SAMPLE_RECORD_TRANSACTIONS,
  SAMPLE_RECONCILIATION_STREAMS,
  INITIAL_SCHEDULE_CONFIG,
  SAMPLE_AUDIT_EVENTS,
  EXPECTED_PERIOD_CHECKLIST
} from '../api/mockData/sampleBusinessRecords';
import { recordsRepository } from '../repositories/recordsRepository';
import { auditService } from './auditService';
import { requirePermission } from './authorization';
import { actionForLegacyEvent, entityForLegacyEvent } from './legacyAuditMapping';
import type { AuditAction, AuditEntity, AuditValue } from '../types';

// Storage access now lives in recordsRepository (see repositories/recordsRepository.ts);
// destructured here so every call site below is unchanged.
const { getStorage, setStorage, STORAGE_KEYS } = recordsRepository;

export const recordsService = {
  // Periods
  getPeriods(): RecordPeriod[] {
    return RECORD_PERIODS;
  },

  getCategories() {
    return RECORD_CATEGORIES;
  },

  // Records
  async getRecords(businessId: string, periodCode?: string): Promise<BusinessRecordItem[]> {
    const all = getStorage<BusinessRecordItem[]>(STORAGE_KEYS.RECORDS, SAMPLE_BUSINESS_RECORDS);
    const filtered = all.filter(r => r.businessId === businessId || businessId === 'demo-b1');
    if (periodCode) {
      return filtered.filter(r => r.period.code === periodCode);
    }
    return filtered;
  },

  async getRecordById(id: string): Promise<BusinessRecordItem | undefined> {
    const all = getStorage<BusinessRecordItem[]>(STORAGE_KEYS.RECORDS, SAMPLE_BUSINESS_RECORDS);
    return all.find(r => r.id === id);
  },

  async uploadRecord(payload: {
    businessId: string;
    name: string;
    category: RecordCategory;
    subcategory: string;
    period: RecordPeriod;
    accountSource: string;
    accountIdentifierMasked?: string;
    format: BusinessRecordItem['format'];
    fileSizeFormatted: string;
    notes?: string;
    extractedSummary?: BusinessRecordItem['extractedSummary'];
    userConfirmedAccuracy: boolean;
    uploadedByUserName: string;
    /** SHA-256 of the file's bytes. Omitted when it could not be computed. */
    sha256Hash?: string | null;
  }): Promise<{ record: BusinessRecordItem; supersededVersion?: BusinessRecordItem }> {
    requirePermission('records.upload');
    const all = getStorage<BusinessRecordItem[]>(STORAGE_KEYS.RECORDS, SAMPLE_BUSINESS_RECORDS);

    // Check if there is an existing current version for this period, category, and account source
    const existing = all.find(r =>
      (r.businessId === payload.businessId || payload.businessId === 'demo-b1') &&
      r.period.code === payload.period.code &&
      r.category === payload.category &&
      r.accountSource.toLowerCase() === payload.accountSource.toLowerCase() &&
      r.isCurrentVersion
    );

    let nextVersion = 1;
    let supersededVersion: BusinessRecordItem | undefined;

    if (existing) {
      nextVersion = existing.version + 1;
      existing.isCurrentVersion = false;
      existing.status = 'SUPERSEDED';
      existing.supersededById = `rec_${Date.now()}`;
      supersededVersion = existing;
    }

    const newRecordId = supersededVersion ? supersededVersion.supersededById! : `rec_${Date.now()}`;
    const timestamp = new Date().toISOString();
    const fingerprint = payload.sha256Hash ?? '';

    const newRecord: BusinessRecordItem = {
      id: newRecordId,
      businessId: payload.businessId,
      name: payload.name,
      category: payload.category,
      subcategory: payload.subcategory,
      period: payload.period,
      accountSource: payload.accountSource,
      accountIdentifierMasked: payload.accountIdentifierMasked,
      format: payload.format,
      fileSizeFormatted: payload.fileSizeFormatted,
      sha256Hash: fingerprint,
      status: payload.extractedSummary ? 'PROCESSED' : 'UPLOADED',
      version: nextVersion,
      isCurrentVersion: true,
      userConfirmedAccuracy: payload.userConfirmedAccuracy,
      confirmationTimestamp: payload.userConfirmedAccuracy ? timestamp : undefined,
      uploadedByUserName: payload.uploadedByUserName,
      uploadDate: timestamp.split('T')[0],
      storageRefKey: `s3://myca-records-vault/${payload.businessId}/${payload.period.code}/${payload.name}`,
      trustLevel: 'USER_PROVIDED',
      extractedSummary: payload.extractedSummary,
      tags: [
        'Authoritative User Record',
        payload.period.label,
        nextVersion > 1 ? `v${nextVersion} Revised` : 'v1 Initial'
      ],
      notes: payload.notes,
      auditTrailCount: 2
    };

    all.unshift(newRecord);
    setStorage(STORAGE_KEYS.RECORDS, all);

    // Record Audit Events
    const audits = getStorage<RecordAuditEvent[]>(STORAGE_KEYS.AUDIT, SAMPLE_AUDIT_EVENTS);
    audits.unshift({
      id: `audit-${Date.now()}-1`,
      businessId: payload.businessId,
      recordId: newRecord.id,
      recordName: newRecord.name,
      timestamp,
      eventType: 'RECORD_UPLOADED',
      userFullName: payload.uploadedByUserName,
      details: `Uploaded ${newRecord.name} (${newRecord.category}) for ${payload.period.label}.`,
      metadataHash: fingerprint || undefined,
      versionNumber: nextVersion
    });

    if (payload.userConfirmedAccuracy) {
      audits.unshift({
        id: `audit-${Date.now()}-2`,
        businessId: payload.businessId,
        recordId: newRecord.id,
        recordName: newRecord.name,
        timestamp,
        eventType: 'USER_ACCURACY_CONFIRMED',
        userFullName: payload.uploadedByUserName,
        details: `Confirmed ownership and accuracy: "I confirm that the information provided is accurate to the best of my knowledge."`,
        versionNumber: nextVersion
      });
    }

    if (supersededVersion) {
      audits.unshift({
        id: `audit-${Date.now()}-3`,
        businessId: payload.businessId,
        recordId: supersededVersion.id,
        recordName: supersededVersion.name,
        timestamp,
        eventType: 'NEW_VERSION_SUPERSEDED',
        userFullName: payload.uploadedByUserName,
        details: `Version ${supersededVersion.version} superseded by Version ${nextVersion} (${newRecord.name}). Previous version preserved.`,
        versionNumber: supersededVersion.version
      });
    }

    setStorage(STORAGE_KEYS.AUDIT, audits);

    await auditService.recordQuietly({
      businessId: payload.businessId,
      action: 'RECORD_UPLOADED',
      entity: { type: 'RECORD', id: newRecord.id, label: newRecord.name },
      summary: `Uploaded ${newRecord.name} for ${payload.period.label} (version ${nextVersion}).`,
      previousValue: null,
      newValue: { version: nextVersion, period: payload.period.label, category: newRecord.category },
      context: 'Business Records → Upload'
    });
    if (supersededVersion) {
      await auditService.recordQuietly({
        businessId: payload.businessId,
        action: 'RECORD_VERSION_REPLACED',
        entity: { type: 'RECORD', id: supersededVersion.id, label: supersededVersion.name },
        summary: `Version ${supersededVersion.version} replaced by version ${nextVersion}. The earlier version is preserved.`,
        previousValue: { version: supersededVersion.version, recordId: supersededVersion.id },
        newValue: { version: nextVersion, recordId: newRecord.id },
        context: 'Business Records → Upload'
      });
    }

    return { record: newRecord, supersededVersion };
  },

  // Transactions Ledger
  async getTransactions(businessId: string): Promise<RecordTransaction[]> {
    const txns = getStorage<RecordTransaction[]>(STORAGE_KEYS.TRANSACTIONS, SAMPLE_RECORD_TRANSACTIONS);
    return txns.filter(t => t.businessId === businessId || businessId === 'demo-b1');
  },

  async reclassifyTransaction(
    txnId: string,
    newCategory: TransactionLedgerCategory,
    userName: string
  ): Promise<RecordTransaction | undefined> {
    const txns = getStorage<RecordTransaction[]>(STORAGE_KEYS.TRANSACTIONS, SAMPLE_RECORD_TRANSACTIONS);
    requirePermission('financials.view');
    requirePermission('records.confirm_data');
    const item = txns.find(t => t.id === txnId);
    if (!item) return undefined;

    const oldCategory = item.category;
    item.category = newCategory;
    item.reclassificationStatus = 'USER_RECLASSIFIED';
    item.confidenceScore = 'HIGH';
    if (item.reconciliationStatus === 'NEEDS_REVIEW') {
      item.reconciliationStatus = 'MATCHED';
    }

    setStorage(STORAGE_KEYS.TRANSACTIONS, txns);

    // Audit event
    const audits = getStorage<RecordAuditEvent[]>(STORAGE_KEYS.AUDIT, SAMPLE_AUDIT_EVENTS);
    audits.unshift({
      id: `audit-${Date.now()}`,
      businessId: item.businessId,
      recordId: item.recordId,
      recordName: item.recordName,
      timestamp: new Date().toISOString(),
      eventType: 'TRANSACTION_RECLASSIFIED',
      userFullName: userName,
      details: `Reclassified transaction #${item.id} from "${oldCategory}" to "${newCategory}".`
    });
    setStorage(STORAGE_KEYS.AUDIT, audits);
    await auditService.recordQuietly({
      businessId: item.businessId,
      action: 'RECORD_EDITED',
      entity: { type: 'RECORD', id: item.recordId ?? item.id, label: item.recordName ?? `Transaction ${item.id}` },
      summary: `Reclassified transaction ${item.id}.`,
      previousValue: { category: oldCategory },
      newValue: { category: newCategory },
      context: 'Business Records → Transaction ledger'
    });

    return item;
  },

  // Reconciliations
  async getReconciliations(businessId: string): Promise<ReconciliationStream[]> {
    const recons = getStorage<ReconciliationStream[]>(STORAGE_KEYS.RECONCILIATIONS, SAMPLE_RECONCILIATION_STREAMS);
    return recons.filter(r => r.businessId === businessId || businessId === 'demo-b1');
  },

  // Schedule
  async getScheduleConfig(): Promise<RecordScheduleConfig> {
    return getStorage<RecordScheduleConfig>(STORAGE_KEYS.SCHEDULE, INITIAL_SCHEDULE_CONFIG);
  },

  async updateScheduleConfig(updates: Partial<RecordScheduleConfig>, userName: string): Promise<RecordScheduleConfig> {
    const current = getStorage<RecordScheduleConfig>(STORAGE_KEYS.SCHEDULE, INITIAL_SCHEDULE_CONFIG);
    const updated = { ...current, ...updates };
    setStorage(STORAGE_KEYS.SCHEDULE, updated);

    const audits = getStorage<RecordAuditEvent[]>(STORAGE_KEYS.AUDIT, SAMPLE_AUDIT_EVENTS);
    audits.unshift({
      id: `audit-${Date.now()}`,
      businessId: 'biz_sharma_eng_01',
      timestamp: new Date().toISOString(),
      eventType: 'SCHEDULE_UPDATED',
      userFullName: userName,
      details: `Updated record upload schedule frequency to ${updated.preferredFrequency}.`
    });
    setStorage(STORAGE_KEYS.AUDIT, audits);

    return updated;
  },

  /** Lets other services (extraction confirmations, reconciliation, workflows) write to the same immutable trail. */
  async appendAuditEvent(
    event: Omit<RecordAuditEvent, 'id' | 'timestamp'>,
    ledger?: { action?: AuditAction; entity?: AuditEntity; summary?: string; previousValue?: AuditValue; newValue?: AuditValue; context?: string }
  ): Promise<RecordAuditEvent> {
    const audits = getStorage<RecordAuditEvent[]>(STORAGE_KEYS.AUDIT, SAMPLE_AUDIT_EVENTS);
    const created: RecordAuditEvent = {
      ...event,
      id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString()
    };
    audits.unshift(created);
    setStorage(STORAGE_KEYS.AUDIT, audits);
    // Mirror into the tamper-evident ledger; legacyEventId stops the history view listing it twice.
    await auditService.recordQuietly({
      businessId: event.businessId,
      action: ledger?.action ?? actionForLegacyEvent(event.eventType),
      entity: ledger?.entity ?? entityForLegacyEvent(event),
      summary: ledger?.summary ?? event.details,
      previousValue: ledger?.previousValue,
      newValue: ledger?.newValue,
      context: ledger?.context ?? 'Business Records',
      legacyEventId: created.id
    });
    return created;
  },

  // Audit Events
  async getAuditEvents(businessId: string): Promise<RecordAuditEvent[]> {
    const audits = getStorage<RecordAuditEvent[]>(STORAGE_KEYS.AUDIT, SAMPLE_AUDIT_EVENTS);
    return audits.filter(a => a.businessId === businessId || businessId === 'demo-b1');
  },

  // Completeness Checklist & Metric
  getExpectedPeriodChecklist() {
    return EXPECTED_PERIOD_CHECKLIST;
  },

  calculatePeriodCompleteness(records: BusinessRecordItem[]) {
    const mandatoryExpected = EXPECTED_PERIOD_CHECKLIST.filter(c => c.isMandatory);
    let satisfied = 0;

    // Check received mandatory
    mandatoryExpected.forEach(item => {
      const match = records.find(r =>
        r.category === item.category &&
        r.isCurrentVersion &&
        (r.status === 'PROCESSED' || r.status === 'RECONCILED' || r.status === 'UPLOADED')
      );
      if (match) satisfied++;
    });

    const percent = Math.round((satisfied / mandatoryExpected.length) * 100);
    const receivedCount = records.filter(r => r.isCurrentVersion && r.status !== 'SUPERSEDED').length;
    const needsReviewCount = records.filter(r => r.status === 'NEEDS_REVIEW').length;
    const missingCount = mandatoryExpected.length - satisfied;

    return {
      percentage: percent,
      totalExpected: mandatoryExpected.length,
      receivedCount,
      needsReviewCount,
      missingCount: Math.max(0, missingCount)
    };
  }
};
