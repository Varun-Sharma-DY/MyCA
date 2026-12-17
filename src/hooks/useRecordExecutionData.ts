import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BusinessRecordItem,
  ComplianceItem,
  DiscrepancyResolutionKind,
  ReconciliationDiscrepancy,
  RecordComplianceLink,
  RecordIntelligence
} from '../types';
import { useBusiness } from '../context/BusinessContext';
import { useAuth } from '../context/AuthContext';
import { documentIntelligenceService } from '../services/documentIntelligenceService';
import { reconciliationService } from '../services/reconciliationService';
import { buildRecordLinks, linksForRecord, recordLinkService } from '../services/recordLinkService';
import { workflowExecutionService } from '../services/workflowExecutionService';
import { resourceCache, cacheKeys } from './resourceCache';

/**
 * Data + actions the Business Records screens need for the execution layer:
 * extracted fields, reconciliation discrepancies, and record ↔ compliance links.
 * All behavior lives in services; this only wires them to React state.
 */
export function useRecordExecutionData(records: BusinessRecordItem[]) {
  const { activeBusiness, compliances } = useBusiness();
  const { user } = useAuth();
  const userName = user?.fullName || 'Authorized Signatory';
  const businessId = activeBusiness?.id || 'demo-b1';

  const [intelligence, setIntelligence] = useState<RecordIntelligence[]>(() => resourceCache.get<RecordIntelligence[]>(cacheKeys.intelligence(businessId)) ?? []);
  const [discrepancies, setDiscrepancies] = useState<ReconciliationDiscrepancy[]>(() => resourceCache.get<ReconciliationDiscrepancy[]>(cacheKeys.discrepancies(businessId)) ?? []);
  const [version, setVersion] = useState(0);

  const reload = useCallback(async () => {
    const [intel, discs] = await Promise.all([
      documentIntelligenceService.getAllIntelligence(),
      reconciliationService.getDiscrepancies(businessId)
    ]);
    resourceCache.set(cacheKeys.intelligence(businessId), intel);
    resourceCache.set(cacheKeys.discrepancies(businessId), discs);
    setIntelligence(intel);
    setDiscrepancies(discs);
    setVersion(v => v + 1);
  }, [businessId]);

  useEffect(() => { reload(); }, [reload, records.length]);

  const links: RecordComplianceLink[] = useMemo(() => {
    void version;
    return buildRecordLinks({
      records, compliances, discrepancies,
      completions: workflowExecutionService.getCompletions(), userLinks: recordLinkService.getUserLinks()
    });
  }, [records, compliances, discrepancies, version]);

  const intelligenceByRecord = useMemo(() => Object.fromEntries(intelligence.map(i => [i.recordId, i])), [intelligence]);

  return {
    intelligence,
    intelligenceByRecord,
    discrepancies,
    links,
    linksForRecord: (recordId: string) => linksForRecord(links, recordId),
    discrepanciesForRecord: (recordId: string) => discrepancies.filter(d => d.relatedRecordIds.includes(recordId)),
    complianceLabelsFor: (d: ReconciliationDiscrepancy) =>
      d.relatedComplianceIds.map(id => compliances.find(c => c.id === id)?.code).filter((c): c is string => !!c),
    reload,
    confirmField: async (fieldId: string) => { await documentIntelligenceService.confirmField(fieldId, userName); await reload(); },
    correctField: async (fieldId: string, value: string) => { await documentIntelligenceService.correctField(fieldId, value, userName); await reload(); },
    rejectField: async (fieldId: string) => { await documentIntelligenceService.rejectField(fieldId, userName); await reload(); },
    linkRecord: async (record: BusinessRecordItem, compliance: ComplianceItem) => { await recordLinkService.linkRecord(record, compliance, userName); await reload(); },
    resolveDiscrepancy: async (d: ReconciliationDiscrepancy, input: { kind: DiscrepancyResolutionKind; note: string; acceptedSourceLabel?: string }) => {
      await reconciliationService.resolveDiscrepancy(d, input, userName);
      await reload();
    },
    reopenDiscrepancy: async (d: ReconciliationDiscrepancy) => { await reconciliationService.reopenDiscrepancy(d, userName); await reload(); }
  };
}

export type RecordExecutionData = ReturnType<typeof useRecordExecutionData>;
