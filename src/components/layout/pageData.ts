/**
 * What each section reads from the services, so it can be loaded before the
 * section is shown. Keys match the ones the pages use, and every read still
 * goes through the service's own permission check.
 */
import { activityService, calendarService, recordsService } from '../../services';
import { noticeService } from '../../services/noticeService';
import { documentIntelligenceService } from '../../services/documentIntelligenceService';
import { reconciliationService } from '../../services/reconciliationService';
import { integrationsService } from '../../services/integrationsService';
import { activityHistoryService } from '../../services/activityHistoryService';
import { cacheKeys, prefetch } from '../../hooks/resourceCache';
import type { Permission } from '../../types';
import type { NavTab } from './Sidebar';

export function prefetchPageData(tab: NavTab, businessId: string, can: (p: Permission) => boolean): Promise<unknown> {
  const jobs: Promise<void>[] = [];
  const records = () => {
    if (can('records.view')) jobs.push(prefetch(cacheKeys.records(businessId), () => recordsService.getRecords(businessId)));
  };
  const reconciliations = () => {
    if (can('financials.view')) jobs.push(prefetch(cacheKeys.reconciliations(businessId), () => recordsService.getReconciliations(businessId)));
  };

  switch (tab) {
    case 'home':
      jobs.push(prefetch(cacheKeys.activities(businessId), () => activityService.getActivityLogs()));
      records();
      reconciliations();
      break;
    case 'calendar':
      if (can('compliance.view')) jobs.push(prefetch(cacheKeys.deadlines(businessId), () => calendarService.getDeadlines(businessId)));
      break;
    case 'notices':
      if (can('notices.view')) jobs.push(prefetch(cacheKeys.notices(businessId), () => noticeService.list(businessId)));
      break;
    case 'documents':
      if (!can('records.view')) break;
      records();
      reconciliations();
      jobs.push(
        prefetch(cacheKeys.transactions(businessId), () => recordsService.getTransactions(businessId)),
        prefetch(cacheKeys.schedule(businessId), () => recordsService.getScheduleConfig()),
        prefetch(cacheKeys.auditEvents(businessId), () => recordsService.getAuditEvents(businessId)),
        prefetch(cacheKeys.intelligence(businessId), () => documentIntelligenceService.getAllIntelligence()),
        prefetch(cacheKeys.discrepancies(businessId), () => reconciliationService.getDiscrepancies(businessId))
      );
      break;
    case 'integrations':
      if (can('integrations.view')) jobs.push(prefetch(cacheKeys.connections(businessId), () => integrationsService.getConnections(businessId)));
      break;
    case 'more':
    case 'settings':
      if (can('audit.view')) jobs.push(prefetch(cacheKeys.history(businessId), () => activityHistoryService.list(businessId)));
      break;
    default:
      break;
  }
  return Promise.all(jobs);
}
