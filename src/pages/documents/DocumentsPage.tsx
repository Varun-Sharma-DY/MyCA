import React, { useState, useEffect, useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import {
  BusinessRecordItem,
  RecordPeriod,
  RecordCategory,
  RecordTransaction,
  ReconciliationStream,
  RecordScheduleConfig,
  RecordAuditEvent
} from '../../types';
import { recordsService } from '../../services';
import { BusinessRecordsHeader } from '../../components/records/BusinessRecordsHeader';
import { RecordCompletenessWidget } from '../../components/records/RecordCompletenessWidget';
import { RecordsRepositoryTab } from '../../components/records/RecordsRepositoryTab';
import { TransactionLedgerTab } from '../../components/records/TransactionLedgerTab';
import { ReconciliationTab } from '../../components/records/ReconciliationTab';
import { RecordScheduleTab } from '../../components/records/RecordScheduleTab';
import { AuditTrailTab } from '../../components/records/AuditTrailTab';
import { RecordUploadModal } from '../../components/records/RecordUploadModal';
import { AccountingSoftwareView } from '../../components/integrations/AccountingSoftwareView';
import { RecordIntelligenceModal } from '../../components/records/RecordIntelligenceModal';
import { usePermissions } from '../../context/PermissionContext';
import { useRecordExecutionData } from '../../hooks/useRecordExecutionData';
import { readPreferencesSync } from '../../repositories/settingsRepository';
import {
  FileText,
  Receipt,
  Layers,
  CalendarClock,
  History,
  Cable
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Reveal, SkeletonCard, SkeletonList } from '../../components/ui/Skeleton';
import { useViewState } from '../../hooks/useViewState';
import { useToast } from '../../components/ui/Toast';
import { resourceCache, cacheKeys } from '../../hooks/resourceCache';

type RecordsTab = 'REPOSITORY' | 'LEDGER' | 'RECONCILIATION' | 'SCHEDULE' | 'AUDIT' | 'INTEGRATIONS';

interface DocumentsPageProps {
  onOpenUpload?: () => void;
  initialTab?: 'REPOSITORY' | 'LEDGER' | 'RECONCILIATION' | 'SCHEDULE' | 'AUDIT' | 'INTEGRATIONS';
  onNavigateToBusinessProfile?: () => void;
  onNavigateToIntegrations?: () => void;
  /** Opens the guided workflow for a compliance that uses a record. */
  onOpenComplianceWorkflow?: (complianceId: string) => void;
}

export const DocumentsPage: React.FC<DocumentsPageProps> = ({
  initialTab = 'REPOSITORY',
  onNavigateToBusinessProfile,
  onNavigateToIntegrations,
  onOpenComplianceWorkflow
}) => {
  const { activeBusiness, compliances } = useBusiness();
  const { can } = usePermissions();
  const canFinancials = can('financials.view');
  const canAudit = can('audit.view');
  const canIntegrations = can('integrations.view');
  const { user } = useAuth();

  const reduce = useReducedMotion();
  const { notify } = useToast();
  const vk = activeBusiness?.id ?? 'none';

  // Active view tab — remembered when you leave and come back
  const [activeTab, setActiveTab] = useViewState<RecordsTab>(`records.tab:${vk}`, initialTab);

  // Periods
  const periods = useMemo(() => recordsService.getPeriods(), []);
  const [selectedPeriod, setSelectedPeriod] = useViewState<RecordPeriod>(`records.period:${vk}`, periods[0]);
  const [loaded, setLoaded] = useState(() => resourceCache.has(cacheKeys.records(activeBusiness?.id || 'demo-b1')));

  // Data states — start from the last loaded copy so revisits render complete
  const cacheBiz = activeBusiness?.id || 'demo-b1';
  const [records, setRecords] = useState<BusinessRecordItem[]>(() => resourceCache.get<BusinessRecordItem[]>(cacheKeys.records(cacheBiz)) ?? []);
  const [transactions, setTransactions] = useState<RecordTransaction[]>(() => resourceCache.get<RecordTransaction[]>(cacheKeys.transactions(cacheBiz)) ?? []);
  const [reconciliations, setReconciliations] = useState<ReconciliationStream[]>(() => resourceCache.get<ReconciliationStream[]>(cacheKeys.reconciliations(cacheBiz)) ?? []);
  const [scheduleConfig, setScheduleConfig] = useState<RecordScheduleConfig | null>(() => resourceCache.get<RecordScheduleConfig>(cacheKeys.schedule(cacheBiz)) ?? null);
  const [auditEvents, setAuditEvents] = useState<RecordAuditEvent[]>(() => resourceCache.get<RecordAuditEvent[]>(cacheKeys.auditEvents(cacheBiz)) ?? []);

  // Filter state for Audit Trail if launched from a specific record
  const [auditFilterRecordId, setAuditFilterRecordId] = useState<string | undefined>(undefined);

  // Execution layer: extracted fields, discrepancies, record ↔ compliance links
  const exec = useRecordExecutionData(records);
  const [intelligenceRecordId, setIntelligenceRecordId] = useState<string | null>(null);
  const intelligenceRecord = records.find(r => r.id === intelligenceRecordId) ?? null;

  // Upload Modal state
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadCategoryTarget, setUploadCategoryTarget] = useState<RecordCategory | undefined>(undefined);

  // Load all initial data
  const loadData = async () => {
    const bizId = activeBusiness?.id || 'demo-b1';
    try {
      const [recs, txns, recons, sched, audits] = await Promise.all([
        recordsService.getRecords(bizId),
        recordsService.getTransactions(bizId),
        recordsService.getReconciliations(bizId),
        recordsService.getScheduleConfig(),
        recordsService.getAuditEvents(bizId)
      ]);
      setRecords(recs);
      setTransactions(txns);
      setReconciliations(recons);
      setScheduleConfig(sched);
      setAuditEvents(audits);
      resourceCache.set(cacheKeys.records(bizId), recs);
      resourceCache.set(cacheKeys.transactions(bizId), txns);
      resourceCache.set(cacheKeys.reconciliations(bizId), recons);
      resourceCache.set(cacheKeys.schedule(bizId), sched);
      resourceCache.set(cacheKeys.auditEvents(bizId), audits);
    } catch {
      // Keep whatever was already shown; the tabs show their own empty states.
    } finally {
      setLoaded(true);
    }
  };

  useEffect(() => {
    loadData();
  }, [activeBusiness?.id]);

  // Completeness Metrics
  const completeness = useMemo(() => {
    return recordsService.calculatePeriodCompleteness(records);
  }, [records]);

  // Upload handler
  const handleOpenUpload = (category?: RecordCategory) => {
    setUploadCategoryTarget(category ?? readPreferencesSync(activeBusiness?.id).records.defaultUploadCategory);
    setIsUploadModalOpen(true);
  };

  const handleUploadSuccess = (newRecord: BusinessRecordItem) => {
    setIsUploadModalOpen(false);
    loadData();
    notify({
      title: 'Record stored',
      description: `${newRecord.name} was saved for ${newRecord.period.label}. It now appears in the repository below.`
    });
  };

  const handleViewAuditTrailForRecord = (recordId?: string) => {
    setAuditFilterRecordId(recordId);
    setActiveTab('AUDIT');
  };

  const nextWindow = {
    start: scheduleConfig?.nextCollectionWindowStart || '01 May 2026',
    end: scheduleConfig?.nextCollectionWindowEnd || '07 May 2026',
    periodLabel: scheduleConfig?.periodCoveredLabel || 'April 2026'
  };

  const discrepanciesCount = reconciliations.filter(
    r => r.status === 'CONFLICT' || r.status === 'PARTIALLY_MATCHED'
  ).length;

  return (
    <div className="space-y-6">
      {/* 1. Primary Header with Customer Responsibility and Boundary Explainer */}
      <BusinessRecordsHeader
        onOpenUpload={() => handleOpenUpload()}
        onOpenSchedule={() => setActiveTab('SCHEDULE')}
        onOpenAccountingSoftware={() => setActiveTab('INTEGRATIONS')}
      />

      {/* 2. Completeness Metric & Next Collection Window Widget */}
      <RecordCompletenessWidget
        periods={periods}
        selectedPeriod={selectedPeriod}
        onSelectPeriod={p => setSelectedPeriod(p)}
        completeness={completeness}
        nextWindow={nextWindow}
        onOpenUpload={() => handleOpenUpload()}
        onFilterMissing={() => setActiveTab('SCHEDULE')}
      />

      {/* 3. Section tabs */}
      <SegmentedControl<RecordsTab>
        variant="underline"
        ariaLabel="Business records views"
        idPrefix="records"
        value={activeTab}
        onChange={tab => {
          if (tab === 'REPOSITORY') setAuditFilterRecordId(undefined);
          setActiveTab(tab);
        }}
        options={[
          { value: 'REPOSITORY', label: 'Records Repository', icon: <FileText size={15} aria-hidden="true" />, count: records.filter(r => r.isCurrentVersion).length },
          ...(canFinancials ? [
            { value: 'LEDGER' as RecordsTab, label: 'Transaction Ledger', icon: <Receipt size={15} aria-hidden="true" />, count: transactions.length },
            { value: 'RECONCILIATION' as RecordsTab, label: 'Reconciliation & Cross-Checks', icon: <Layers size={15} aria-hidden="true" />, count: discrepanciesCount > 0 ? discrepanciesCount : undefined, countTone: 'warn' as const }
          ] : []),
          { value: 'SCHEDULE', label: 'Collection Schedule', icon: <CalendarClock size={15} aria-hidden="true" /> },
          ...(canAudit ? [{ value: 'AUDIT' as RecordsTab, label: 'Statutory Audit Trail', icon: <History size={15} aria-hidden="true" />, count: auditEvents.length }] : []),
          ...(canIntegrations ? [{ value: 'INTEGRATIONS' as RecordsTab, label: 'Accounting Software', icon: <Cable size={15} aria-hidden="true" /> }] : [])
        ]}
      />

      {/* 4. Tab panels: a quick cross-fade keeps the switch readable without slowing it down */}
      <Reveal loading={!loaded} label="Loading business records" skeleton={<div className="space-y-4"><SkeletonCard lines={2} /><SkeletonList rows={4} /></div>}>
      <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeTab}
        id="records-panel"
        role="tabpanel"
        aria-labelledby={`records-tab-${activeTab}`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
      >
        {activeTab === 'REPOSITORY' && (
          <RecordsRepositoryTab
            records={records}
            selectedPeriod={selectedPeriod}
            onOpenUpload={cat => handleOpenUpload(cat)}
            onViewAuditTrail={recId => handleViewAuditTrailForRecord(recId)}
            intelligenceByRecord={exec.intelligenceByRecord}
            linksForRecord={exec.linksForRecord}
            onOpenIntelligence={setIntelligenceRecordId}
          />
        )}

        {activeTab === 'LEDGER' && canFinancials && (
          <TransactionLedgerTab
            transactions={transactions}
            onTransactionUpdated={() => loadData()}
          />
        )}

        {activeTab === 'RECONCILIATION' && canFinancials && (
          <ReconciliationTab
            reconciliations={reconciliations}
            onOpenUpload={() => handleOpenUpload()}
            onNavigateToBusinessProfile={onNavigateToBusinessProfile}
            exec={exec}
            onRefresh={loadData}
          />
        )}

        {activeTab === 'SCHEDULE' && scheduleConfig && (
          <RecordScheduleTab
            config={scheduleConfig}
            onConfigUpdated={updated => setScheduleConfig(updated)}
            onOpenUpload={cat => handleOpenUpload(cat)}
          />
        )}

        {activeTab === 'AUDIT' && canAudit && (
          <AuditTrailTab
            events={auditEvents}
            filterRecordId={auditFilterRecordId}
            onClearFilter={() => setAuditFilterRecordId(undefined)}
          />
        )}

        {activeTab === 'INTEGRATIONS' && canIntegrations && (
          <AccountingSoftwareView
            variant="embedded"
            onNavigateToBusinessProfile={onNavigateToBusinessProfile}
            onNavigateToRecordsRepository={() => setActiveTab('REPOSITORY')}
          />
        )}
      </motion.div>
      </AnimatePresence>
      </Reveal>

      <RecordIntelligenceModal
        record={intelligenceRecord}
        intelligence={intelligenceRecord ? exec.intelligenceByRecord[intelligenceRecord.id] : undefined}
        links={intelligenceRecord ? exec.linksForRecord(intelligenceRecord.id) : []}
        discrepancies={intelligenceRecord ? exec.discrepanciesForRecord(intelligenceRecord.id) : []}
        compliances={compliances}
        onClose={() => setIntelligenceRecordId(null)}
        onConfirm={exec.confirmField}
        onCorrect={exec.correctField}
        onReject={exec.rejectField}
        onLinkToCompliance={exec.linkRecord}
        onResolveDiscrepancy={exec.resolveDiscrepancy}
        onOpenCompliance={onOpenComplianceWorkflow ? id => { setIntelligenceRecordId(null); onOpenComplianceWorkflow(id); } : undefined}
      />

      {/* 5. Production-Ready Record Upload Modal */}
      <RecordUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={handleUploadSuccess}
        initialCategory={uploadCategoryTarget}
        initialPeriod={selectedPeriod}
      />
    </div>
  );
};
