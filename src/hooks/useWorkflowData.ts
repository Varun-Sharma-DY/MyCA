import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AccountingConnection,
  BusinessRecordItem,
  ComplianceItem,
  DiscrepancyResolutionKind,
  EscalationRequest,
  NormalizedAccountingRecord,
  ReconciliationDiscrepancy,
  RecordComplianceLink,
  RecordIntelligence,
  WorkflowCompletionRecord,
  WorkflowDraft
} from '../types';
import { useBusiness } from '../context/BusinessContext';
import { useAuth } from '../context/AuthContext';
import { recordsService, integrationsService } from '../services';
import { documentIntelligenceService } from '../services/documentIntelligenceService';
import { reconciliationService, discrepanciesForCompliance } from '../services/reconciliationService';
import { evaluateWorkflow, workflowExecutionService, emptyDraft } from '../services/workflowExecutionService';
import { assessEscalation, escalationService } from '../services/escalationService';
import { buildRecordLinks, linksForCompliance, recordLinkService } from '../services/recordLinkService';
import { getDataGaps } from '../services/complianceEngine';
import { complianceService } from '../services';

/**
 * Loads everything a compliance workflow needs (records, extracted fields,
 * discrepancies, accounting data, links) and evaluates it. All logic lives in
 * services; this hook only wires them to React state.
 */
export function useWorkflowData(item: ComplianceItem | null, isOpen: boolean) {
  const { activeBusiness } = useBusiness();
  const { user } = useAuth();
  const userName = user?.fullName || 'Authorized Signatory';

  const [records, setRecords] = useState<BusinessRecordItem[]>([]);
  const [intelligence, setIntelligence] = useState<RecordIntelligence[]>([]);
  const [discrepancies, setDiscrepancies] = useState<ReconciliationDiscrepancy[]>([]);
  const [connections, setConnections] = useState<AccountingConnection[]>([]);
  const [accountingRecords, setAccountingRecords] = useState<NormalizedAccountingRecord[]>([]);
  const [allCompliances, setAllCompliances] = useState<ComplianceItem[]>([]);
  const [draft, setDraft] = useState<WorkflowDraft | null>(null);
  const [completion, setCompletion] = useState<WorkflowCompletionRecord | undefined>();
  const [escalationRequest, setEscalationRequest] = useState<EscalationRequest | undefined>();
  const [userLinksVersion, setUserLinksVersion] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const businessId = activeBusiness?.id || 'demo-b1';

  const reload = useCallback(async () => {
    if (!item) return;
    setIsLoading(true);
    try {
      const [recs, intel, discs, conns, comps] = await Promise.all([
        recordsService.getRecords(businessId),
        documentIntelligenceService.getAllIntelligence(),
        reconciliationService.getDiscrepancies(businessId),
        integrationsService.getConnections(businessId),
        complianceService.getCompliances(businessId)
      ]);
      // Demo connections are stored under the demo business id.
      const finalConns = conns.length ? conns : await integrationsService.getConnections('demo-b1');
      setRecords(recs);
      setIntelligence(intel);
      setDiscrepancies(discs);
      setConnections(finalConns);
      setAccountingRecords(integrationsService.getNormalizedRecords());
      setAllCompliances(comps);
      setDraft(workflowExecutionService.getDraft(item.id));
      setCompletion(workflowExecutionService.getCompletion(item.id));
      setEscalationRequest(escalationService.getRequestFor(item.id));
    } finally {
      setIsLoading(false);
    }
  }, [item?.id, businessId]);

  useEffect(() => {
    if (isOpen && item) reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, item?.id, reload]);

  const dataGaps = useMemo(() => (activeBusiness ? getDataGaps(activeBusiness) : []), [activeBusiness]);

  const evaluation = useMemo(() => {
    if (!item || !draft) return null;
    return evaluateWorkflow({ item, business: activeBusiness, records, intelligence, discrepancies, connections, accountingRecords, dataGaps, draft });
  }, [item, draft, activeBusiness, records, intelligence, discrepancies, connections, accountingRecords, dataGaps]);

  const relatedDiscrepancies = useMemo(
    () => (item ? discrepanciesForCompliance(discrepancies, item.id) : []),
    [discrepancies, item]
  );

  const links: RecordComplianceLink[] = useMemo(() => {
    void userLinksVersion;
    return buildRecordLinks({
      records, compliances: allCompliances, discrepancies,
      completions: workflowExecutionService.getCompletions(), userLinks: recordLinkService.getUserLinks()
    });
  }, [records, allCompliances, discrepancies, completion, userLinksVersion]);

  const complianceLinks = useMemo(() => (item ? linksForCompliance(links, item.id) : []), [links, item]);

  const matchedRecords = useMemo(() => {
    const ids = new Set([...(evaluation?.matchedRecordIds ?? []), ...complianceLinks.map(l => l.recordId)]);
    return records.filter(r => ids.has(r.id));
  }, [evaluation, complianceLinks, records]);

  const assessment = useMemo(() => {
    if (!item || !evaluation) return null;
    return assessEscalation({
      item, business: activeBusiness, evaluation, discrepancies,
      records: matchedRecords.map(r => ({ id: r.id, name: r.name }))
    });
  }, [item, evaluation, activeBusiness, discrepancies, matchedRecords]);

  // ---- actions ----------------------------------------------------------
  const persistDraft = (next: WorkflowDraft) => setDraft(workflowExecutionService.saveDraft(next));

  const setUserValue = (requirementId: string, value: string) => {
    if (!item || !draft) return;
    persistDraft({ ...draft, userValues: { ...draft.userValues, [requirementId]: value } });
  };

  const confirmRequirement = (requirementId: string) => {
    if (!draft || draft.confirmedRequirementIds.includes(requirementId)) return;
    persistDraft({ ...draft, confirmedRequirementIds: [...draft.confirmedRequirementIds, requirementId] });
  };

  const toggleEvidence = (recordId: string) => {
    if (!draft) return;
    const has = draft.evidenceRecordIds.includes(recordId);
    persistDraft({ ...draft, evidenceRecordIds: has ? draft.evidenceRecordIds.filter(id => id !== recordId) : [...draft.evidenceRecordIds, recordId] });
  };

  const setEvidenceRecords = (ids: string[]) => {
    if (!draft) return;
    persistDraft({ ...draft, evidenceRecordIds: ids });
  };

  const confirmField = async (fieldId: string) => { await documentIntelligenceService.confirmField(fieldId, userName); await reload(); };
  const correctField = async (fieldId: string, value: string) => { await documentIntelligenceService.correctField(fieldId, value, userName); await reload(); };
  const rejectField = async (fieldId: string) => { await documentIntelligenceService.rejectField(fieldId, userName); await reload(); };

  const resolveDiscrepancy = async (d: ReconciliationDiscrepancy, input: { kind: DiscrepancyResolutionKind; note: string; acceptedSourceLabel?: string }) => {
    await reconciliationService.resolveDiscrepancy(d, input, userName);
    await reload();
  };

  const prepareEscalation = async (userNote?: string) => {
    if (!item || !assessment) return undefined;
    const req = await escalationService.prepareRequest({ item, business: activeBusiness, assessment, userName, userNote });
    setEscalationRequest(req);
    return req;
  };

  const markEscalationShared = (professionalName: string) => {
    if (!escalationRequest) return;
    setEscalationRequest(escalationService.markShared(escalationRequest.id, professionalName));
  };

  const linkEvidenceRecord = async (record: BusinessRecordItem) => {
    if (!item) return;
    await recordLinkService.linkRecord(record, item, userName);
    setUserLinksVersion(v => v + 1);
  };

  return {
    business: activeBusiness,
    userName,
    isLoading,
    records,
    intelligence,
    discrepancies,
    relatedDiscrepancies,
    draft: draft ?? (item ? emptyDraft(item.id) : null),
    evaluation,
    assessment,
    completion,
    escalationRequest,
    links,
    complianceLinks,
    matchedRecords,
    reload,
    setCompletion,
    setUserValue,
    confirmRequirement,
    toggleEvidence,
    setEvidenceRecords,
    confirmField,
    correctField,
    rejectField,
    resolveDiscrepancy,
    prepareEscalation,
    markEscalationShared,
    linkEvidenceRecord
  };
}

export type WorkflowData = ReturnType<typeof useWorkflowData>;
