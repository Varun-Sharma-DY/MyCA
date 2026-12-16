import type {
  ActivityHistoryFilter,
  ActivityHistoryItem,
  AuditCategory,
  AuditLogEntry,
  RecentActivityItem,
  RecordAuditEvent
} from '../types';
import { auditService, AUDIT_ACTION_LABEL } from './auditService';
import { recordsService } from './recordsService';
import { activityService } from './activityService';
import { requirePermission } from './authorization';
import { ensureDemoAuditHistory } from './demoAuditSeed';
import { LEGACY_EVENT_LABEL, actionForLegacyEvent, entityForLegacyEvent } from './legacyAuditMapping';
import { categoryOfAction } from './auditService';

function fromLedger(e: AuditLogEntry): ActivityHistoryItem {
  return {
    id: e.id, businessId: e.businessId, timestamp: e.timestamp,
    actorName: e.actor.name, actorRole: e.actor.role,
    action: e.action, actionLabel: AUDIT_ACTION_LABEL[e.action], category: e.category,
    entity: e.entity, summary: e.summary, previousValue: e.previousValue, newValue: e.newValue,
    source: e.source, context: e.context, integrity: 'CHAIN', sequence: e.sequence
  };
}

function fromRecordEvent(e: RecordAuditEvent): ActivityHistoryItem {
  const action = actionForLegacyEvent(e.eventType);
  return {
    id: e.id, businessId: e.businessId, timestamp: e.timestamp,
    actorName: e.userFullName, action: 'LEGACY', actionLabel: LEGACY_EVENT_LABEL[e.eventType],
    category: categoryOfAction(action), entity: entityForLegacyEvent(e),
    summary: e.details, source: 'USER_INTERFACE', context: 'Business Records', integrity: 'LEGACY'
  };
}

const ACTIVITY_CATEGORY: Record<RecentActivityItem['type'], AuditCategory> = {
  FILING: 'COMPLIANCE', PAYMENT: 'COMPLIANCE', DOCUMENT_UPLOAD: 'RECORDS', PROFILE_UPDATE: 'PROFILE', TASK_COMPLETED: 'WORKFLOW'
};
const ACTIVITY_LABEL: Record<RecentActivityItem['type'], string> = {
  FILING: 'Filing recorded by user', PAYMENT: 'Payment recorded by user', DOCUMENT_UPLOAD: 'Document uploaded',
  PROFILE_UPDATE: 'Profile updated', TASK_COMPLETED: 'Task completed'
};

function fromActivity(a: RecentActivityItem): ActivityHistoryItem {
  return {
    id: `legacy_${a.id}`, businessId: a.businessId, timestamp: a.timestamp,
    actorName: a.userFullName, action: 'LEGACY', actionLabel: ACTIVITY_LABEL[a.type],
    category: ACTIVITY_CATEGORY[a.type],
    entity: { type: a.type === 'DOCUMENT_UPLOAD' ? 'RECORD' : 'COMPLIANCE', id: a.documentId ?? a.complianceCode ?? a.id, label: a.complianceCode ?? a.title },
    summary: `${a.title}. ${a.description}${a.acknowledgementNumber ? ` Reference entered: ${a.acknowledgementNumber}.` : ''}`,
    source: 'USER_INTERFACE', context: 'Compliance activity', integrity: 'LEGACY'
  };
}

export function filterHistory(items: ActivityHistoryItem[], f: ActivityHistoryFilter = {}): ActivityHistoryItem[] {
  const q = f.query?.trim().toLowerCase();
  return items.filter(i => {
    if (f.category && f.category !== 'ALL' && i.category !== f.category) return false;
    if (f.actorName && i.actorName !== f.actorName) return false;
    if (f.from && i.timestamp.slice(0, 10) < f.from) return false;
    if (f.to && i.timestamp.slice(0, 10) > f.to) return false;
    if (q && !`${i.summary} ${i.entity.label} ${i.actorName} ${i.actionLabel}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export const activityHistoryService = {
  /**
   * One timeline for the business: tamper-evident ledger entries plus older per-feature events that
   * are not already mirrored in the ledger. Newest first.
   */
  async list(businessId: string, filter?: ActivityHistoryFilter): Promise<ActivityHistoryItem[]> {
    requirePermission('audit.view');
    await ensureDemoAuditHistory(businessId);

    const [ledger, recordEvents, activities] = await Promise.all([
      auditService.listByBusiness(businessId),
      recordsService.getAuditEvents(businessId),
      activityService.getActivityLogs(businessId)
    ]);
    const mirrored = new Set(ledger.map(e => e.legacyEventId).filter(Boolean));
    const items = [
      ...ledger.map(fromLedger),
      ...recordEvents.filter(e => !mirrored.has(e.id) && e.businessId === businessId).map(fromRecordEvent),
      ...activities.filter(a => a.businessId === businessId).map(fromActivity)
    ].sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    return filterHistory(items, filter);
  }
};
