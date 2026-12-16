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
  AlertTriangle,
  Cable
} from 'lucide-react';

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

  // Active view tab
  const [activeTab, setActiveTab] = useState<'REPOSITORY' | 'LEDGER' | 'RECONCILIATION' | 'SCHEDULE' | 'AUDIT' | 'INTEGRATIONS'>(initialTab);

  // Periods
  const periods = useMemo(() => recordsService.getPeriods(), []);
  const [selectedPeriod, setSelectedPeriod] = useState<RecordPeriod>(periods[0]);

  // Data states
  const [records, setRecords] = useState<BusinessRecordItem[]>([]);
  const [transactions, setTransactions] = useState<RecordTransaction[]>([]);
  const [reconciliations, setReconciliations] = useState<ReconciliationStream[]>([]);
  const [scheduleConfig, setScheduleConfig] = useState<RecordScheduleConfig | null>(null);
  const [auditEvents, setAuditEvents] = useState<RecordAuditEvent[]>([]);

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
    } catch {
      // fallback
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
    loadData();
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

      {/* 3. Section Navigation Tabs */}
      <div className="border-b border-slate-200">
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none pb-0 text-xs">
          {/* Tab 1: Records Repository */}
          <button
            type="button"
            onClick={() => {
              setAuditFilterRecordId(undefined);
              setActiveTab('REPOSITORY');
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'REPOSITORY'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <FileText size={15} />
            <span>Records Repository</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-slate-100 text-slate-700">
              {records.filter(r => r.isCurrentVersion).length}
            </span>
          </button>

          {/* Tab 2: Transaction Ledger */}
          {canFinancials && (
          <button
            type="button"
            onClick={() => setActiveTab('LEDGER')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'LEDGER'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Receipt size={15} />
            <span>Transaction Ledger</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-slate-100 text-slate-700">
              {transactions.length}
            </span>
          </button>
          )}

          {/* Tab 3: Reconciliation Streams */}
          {canFinancials && (
          <button
            type="button"
            onClick={() => setActiveTab('RECONCILIATION')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'RECONCILIATION'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Layers size={15} />
            <span>Reconciliation & Cross-Checks</span>
            {discrepanciesCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-amber-100 text-amber-800 font-bold">
                {discrepanciesCount} Action
              </span>
            )}
          </button>
          )}

          {/* Tab 4: Upload Schedule */}
          <button
            type="button"
            onClick={() => setActiveTab('SCHEDULE')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'SCHEDULE'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <CalendarClock size={15} />
            <span>Collection Schedule</span>
          </button>

          {/* Tab 5: Immutable Audit Trail */}
          {canAudit && (
          <button
            type="button"
            onClick={() => setActiveTab('AUDIT')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'AUDIT'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <History size={15} />
            <span>Statutory Audit Trail</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-slate-100 text-slate-700">
              {auditEvents.length}
            </span>
          </button>
          )}

          {/* Tab 6: Accounting Software */}
          {canIntegrations && (
          <button
            type="button"
            onClick={() => setActiveTab('INTEGRATIONS')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'INTEGRATIONS'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            <Cable size={15} />
            <span>Accounting Software</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
              CONNECTORS
            </span>
          </button>
          )}
        </div>
      </div>

      {/* 4. Tab Content Panels */}
      <div>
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
            onNavigateToBusinessProfile={onNavigateToBusinessProfile}
            onNavigateToRecordsRepository={() => setActiveTab('REPOSITORY')}
          />
        )}
      </div>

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
