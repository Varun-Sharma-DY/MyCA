import type { AuditAction, AuditEntity, RecordAuditEvent } from '../types';

/**
 * Maps events written by the older per-feature trail (RecordAuditEvent) onto the unified
 * audit vocabulary, so both the live mirror (recordsService.appendAuditEvent) and the
 * read-time history view classify them identically.
 */
const MAP: Record<RecordAuditEvent['eventType'], AuditAction> = {
  RECORD_UPLOADED: 'RECORD_UPLOADED',
  EXTRACTION_COMPLETED: 'RECORD_UPLOADED',
  USER_ACCURACY_CONFIRMED: 'RECORD_CONFIRMED',
  NEW_VERSION_SUPERSEDED: 'RECORD_VERSION_REPLACED',
  TRANSACTION_RECLASSIFIED: 'RECORD_EDITED',
  RECONCILIATION_EXECUTED: 'RECONCILIATION_DECISION',
  DISCREPANCY_FLAGGED: 'RECONCILIATION_REOPENED',
  SCHEDULE_UPDATED: 'PREFERENCES_CHANGED',
  FIELD_CONFIRMED: 'RECORD_CONFIRMED',
  FIELD_CORRECTED: 'RECORD_EDITED',
  FIELD_REJECTED: 'RECORD_EDITED',
  DISCREPANCY_RESOLVED: 'RECONCILIATION_DECISION',
  RECORD_LINKED: 'RECORD_LINKED',
  COMPLETION_RECORDED: 'WORKFLOW_ACTION',
  ESCALATION_PREPARED: 'WORKFLOW_ACTION'
};

export function actionForLegacyEvent(eventType: RecordAuditEvent['eventType']): AuditAction {
  return MAP[eventType];
}

export function entityForLegacyEvent(e: Pick<RecordAuditEvent, 'recordId' | 'recordName' | 'eventType' | 'businessId'>): AuditEntity {
  if (e.eventType === 'DISCREPANCY_RESOLVED' || e.eventType === 'DISCREPANCY_FLAGGED' || e.eventType === 'RECONCILIATION_EXECUTED') {
    return { type: 'DISCREPANCY', id: e.recordId ?? e.businessId, label: e.recordName ?? 'Reconciliation item' };
  }
  if (e.eventType === 'COMPLETION_RECORDED' || e.eventType === 'ESCALATION_PREPARED') {
    return { type: 'COMPLIANCE', id: e.recordId ?? e.businessId, label: e.recordName ?? 'Compliance workflow' };
  }
  if (e.eventType === 'SCHEDULE_UPDATED') {
    return { type: 'SETTINGS', id: `${e.businessId}:records`, label: 'Record schedule' };
  }
  if (e.recordId) return { type: 'RECORD', id: e.recordId, label: e.recordName ?? e.recordId };
  return { type: 'BUSINESS', id: e.businessId, label: 'Business' };
}

export const LEGACY_EVENT_LABEL: Record<RecordAuditEvent['eventType'], string> = {
  RECORD_UPLOADED: 'Record uploaded',
  EXTRACTION_COMPLETED: 'Values extracted from record',
  USER_ACCURACY_CONFIRMED: 'Accuracy confirmed by user',
  NEW_VERSION_SUPERSEDED: 'Record version replaced',
  TRANSACTION_RECLASSIFIED: 'Transaction reclassified',
  RECONCILIATION_EXECUTED: 'Reconciliation run',
  DISCREPANCY_FLAGGED: 'Discrepancy flagged or reopened',
  SCHEDULE_UPDATED: 'Record schedule updated',
  FIELD_CONFIRMED: 'Extracted value confirmed',
  FIELD_CORRECTED: 'Extracted value corrected',
  FIELD_REJECTED: 'Extracted value rejected',
  DISCREPANCY_RESOLVED: 'Reconciliation decision recorded',
  RECORD_LINKED: 'Record linked to compliance',
  COMPLETION_RECORDED: 'Completion recorded by user',
  ESCALATION_PREPARED: 'Professional handoff prepared'
};
