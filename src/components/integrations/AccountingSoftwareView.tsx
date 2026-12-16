import React, { useState, useEffect, useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { 
  AccountingIntegrationMeta, 
  AccountingConnection, 
  SyncSummaryMetrics,
  AccountingSourceReconciliationItem
} from '../../types/integrations';
import { integrationsService } from '../../services/integrationsService';
import { AccountingPlatformCard } from './AccountingPlatformCard';
import { ZohoBooksConnectModal } from './ZohoBooksConnectModal';
import { TallyPrimeConnectModal } from './TallyPrimeConnectModal';
import { SyncSettingsModal } from './SyncSettingsModal';
import { SyncSummaryModal } from './SyncSummaryModal';
import { DataMappingModal } from './DataMappingModal';
import { NormalizedDataViewerModal } from './NormalizedDataViewerModal';
import { ManualImportModal } from './ManualImportModal';
import { SyncHistoryModal } from './SyncHistoryModal';
import { 
  Plus, 
  Search, 
  Layers, 
  Database, 
  GitFork, 
  History, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  ShieldCheck, 
  Info,
  ArrowRight,
  ExternalLink,
  Filter,
  RefreshCw,
  Building2,
  FileSpreadsheet
} from 'lucide-react';

interface AccountingSoftwareViewProps {
  onNavigateToBusinessProfile?: () => void;
  onNavigateToRecordsRepository?: () => void;
}

export const AccountingSoftwareView: React.FC<AccountingSoftwareViewProps> = ({
  onNavigateToBusinessProfile,
  onNavigateToRecordsRepository
}) => {
  const { activeBusiness } = useBusiness();
  const businessId = activeBusiness?.id || 'demo-b1';

  // Platforms and Connections state
  const platforms = useMemo(() => integrationsService.getSupportedPlatforms(), []);
  const [connections, setConnections] = useState<AccountingConnection[]>([]);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CONNECTED' | 'AVAILABLE' | 'COMING_SOON'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [connectingPlatform, setConnectingPlatform] = useState<AccountingIntegrationMeta | null>(null);
  const [managingConnection, setManagingConnection] = useState<AccountingConnection | null>(null);
  const [syncSummary, setSyncSummary] = useState<{ summary: SyncSummaryMetrics; provider: any; providerName: string } | null>(null);
  const [isDataMappingOpen, setIsDataMappingOpen] = useState(false);
  const [isNormalizedDataOpen, setIsNormalizedDataOpen] = useState(false);
  const [isManualImportOpen, setIsManualImportOpen] = useState(false);
  const [isSyncHistoryOpen, setIsSyncHistoryOpen] = useState(false);
  const [syncingProviderId, setSyncingProviderId] = useState<string | null>(null);

  // Variances data
  const varianceChecks = useMemo(() => integrationsService.getVarianceChecks(), []);

  // Load connections
  const loadConnections = async () => {
    try {
      const conns = await integrationsService.getConnections(businessId);
      setConnections(conns);
    } catch {
      // fallback
    }
  };

  useEffect(() => {
    loadConnections();
  }, [businessId]);

  // Sync execution
  const handleSyncNow = async (conn: AccountingConnection) => {
    setSyncingProviderId(conn.provider);
    try {
      const summary = await integrationsService.syncNow(conn.businessId, conn.provider);
      await loadConnections();
      setSyncSummary({
        summary,
        provider: conn.provider,
        providerName: conn.providerName
      });
    } catch {
      // ignore
    } finally {
      setSyncingProviderId(null);
    }
  };

  // Connected software list
  const connectedSoftware = useMemo(() => {
    return connections.filter(c => c.status === 'CONNECTED');
  }, [connections]);

  // Filtered platforms
  const filteredPlatforms = useMemo(() => {
    let list = platforms;

    if (activeFilter === 'CONNECTED') {
      const connectedIds = connectedSoftware.map(c => c.provider);
      list = list.filter(p => connectedIds.includes(p.id));
    } else if (activeFilter === 'AVAILABLE') {
      list = list.filter(p => p.availability === 'AVAILABLE');
    } else if (activeFilter === 'COMING_SOON') {
      list = list.filter(p => p.availability === 'COMING_SOON');
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.capabilities.some(c => c.toLowerCase().includes(q))
      );
    }

    return list;
  }, [platforms, connections, activeFilter, searchQuery, connectedSoftware]);

  // Unsupported search detection (e.g. searching for SAP, Wave, Xero, etc.)
  const isSearchWithoutResults = searchQuery.trim() !== '' && filteredPlatforms.length === 0;

  return (
    <div className="space-y-6">
      {/* 1. Header Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                <ShieldCheck size={12} />
                <span>Verified Accounting Connectors</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Read-Only Principle
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Accounting Software
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Connect your accounting software to let MyCA securely use your business records for compliance analysis and reconciliation.
            </p>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => setIsManualImportOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <UploadCloud size={13} className="text-indigo-600" />
              <span>Import Manually</span>
            </button>

            <button
              type="button"
              onClick={() => {
                // Open first available unconnected platform or Zoho by default
                const zoho = platforms.find(p => p.id === 'zoho');
                if (zoho) setConnectingPlatform(zoho);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Plus size={14} />
              <span>Connect Accounting Software</span>
            </button>
          </div>
        </div>

        {/* Read-Only Statutory Boundary Banner */}
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-600">
          <Info size={15} className="text-indigo-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-slate-800">Read-Only Principle:</strong> MyCA connects strictly to read, normalize, and reconcile accounting data with statutory tax declarations. MyCA will never modify your ledgers, create vouchers, or alter accounting records.
          </div>
        </div>
      </div>

      {/* 2. Secondary Navigation / Tooling Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsNormalizedDataOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold shadow-2xs transition-colors"
          >
            <Database size={13} className="text-indigo-600" />
            <span>Browse Normalized Records</span>
          </button>
          <button
            type="button"
            onClick={() => setIsDataMappingOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold shadow-2xs transition-colors"
          >
            <GitFork size={13} className="text-blue-600" />
            <span>Data Mapping Rules</span>
          </button>
          <button
            type="button"
            onClick={() => setIsSyncHistoryOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold shadow-2xs transition-colors"
          >
            <History size={13} className="text-slate-500" />
            <span>Sync History</span>
          </button>
        </div>

        <span className="text-[11px] font-mono text-slate-400">
          Target Entity: {activeBusiness?.legalName || 'Sharma Engineering Pvt. Ltd.'}
        </span>
      </div>

      {/* 3. Multi-Source Reconciliation with Uploaded Records Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Layers size={15} className="text-indigo-600" />
                <span>Multi-Source Cross-Check & Reconciliation</span>
              </h3>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded">
                1 Variance Identified
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Cross-referencing connected accounting software against uploaded registers and bank receipts.
            </p>
          </div>

          <span className="text-[10px] font-mono text-slate-400 hidden sm:inline-block">
            Period: April 2026
          </span>
        </div>

        {/* Source Comparison Table */}
        <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 font-mono text-[11px] text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-2 px-3">Metric</th>
                <th className="py-2 px-3 text-right">Accounting Software</th>
                <th className="py-2 px-3 text-right">Uploaded Register</th>
                <th className="py-2 px-3 text-right">Bank Receipts</th>
                <th className="py-2 px-3 text-right">Difference</th>
                <th className="py-2 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {varianceChecks.map(vc => (
                <tr key={vc.id} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    {vc.metricName}
                    <span className="block text-[10px] font-normal text-slate-400 font-mono mt-0.5">
                      {vc.period}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-semibold text-slate-800">
                    ₹{(vc.zohoAmount || vc.tallyAmount || 0).toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-700">
                    ₹{vc.uploadedRegisterAmount.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-700">
                    ₹{vc.bankLinkedReceiptsAmount.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold whitespace-nowrap">
                    {vc.varianceAmount > 0 ? (
                      <span className="text-amber-700">+₹{vc.varianceAmount.toLocaleString()}</span>
                    ) : (
                      <span className="text-emerald-700">₹0</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    {vc.reconciliationStatus === 'RECONCILED' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 size={10} />
                        <span>Reconciled</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        <AlertTriangle size={10} />
                        <span>Action Required</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Non-Accusatory Guidance Callout */}
        <div className="p-2.5 bg-amber-50/60 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
          <AlertTriangle size={14} className="text-amber-700 shrink-0 mt-0.5" />
          <span className="leading-relaxed">
            <strong>Source Variance Identified:</strong> These sources contain differences that may require reconciliation. Uploaded sales register shows ₹20,000 higher turnover than accounting software records before GSTR-1 filing.
          </span>
        </div>
      </div>

      {/* 4. Directory Header & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 tracking-tight">
              Supported Accounting Platforms
            </h2>
            <p className="text-xs text-slate-500">
              Only trusted platforms explicitly approved by MyCA are displayed
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Bar */}
            <div className="relative w-full sm:w-56">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search software..."
                className="w-full text-xs pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-indigo-500 shadow-2xs"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-1 bg-white border border-slate-200 p-0.5 rounded-lg shadow-2xs">
              {(['ALL', 'CONNECTED', 'AVAILABLE', 'COMING_SOON'] as const).map(tab => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${
                    activeFilter === tab
                      ? 'bg-indigo-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'ALL' ? 'All' : tab === 'CONNECTED' ? 'Connected' : tab === 'AVAILABLE' ? 'Available' : 'Coming Soon'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Unsupported Software Search Fallback Alert */}
        {isSearchWithoutResults && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center space-y-2">
            <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center mx-auto">
              <HelpCircle size={18} />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-900">
                We don't currently support a direct connection to "{searchQuery}".
              </h4>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                MyCA only connects to certified platforms to protect data integrity. Please do not enter credentials or API keys into any external tools.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsManualImportOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <UploadCloud size={12} />
              <span>Import Data Manually</span>
            </button>
          </div>
        )}

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPlatforms.map(platform => {
            const conn = connections.find(c => c.provider === platform.id);
            return (
              <AccountingPlatformCard
                key={platform.id}
                platform={platform}
                connection={conn}
                onConnect={p => setConnectingPlatform(p)}
                onManage={c => setManagingConnection(c)}
                onSyncNow={c => handleSyncNow(c)}
                isSyncing={syncingProviderId === platform.id}
              />
            );
          })}
        </div>
      </div>

      {/* 5. "Don't see your accounting software?" Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-5 sm:p-6 text-white shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-300 font-bold">
              Alternative Ingestion
            </span>
            <h3 className="text-base font-bold text-white">
              Don't see your accounting software?
            </h3>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              If your business uses custom ERPs or specialized desktop software, you can import standardized CSV or Excel exports directly into your compliance ledger.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsManualImportOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors shrink-0 self-start sm:self-center cursor-pointer"
          >
            <FileSpreadsheet size={14} />
            <span>Import Accounting Data</span>
          </button>
        </div>
      </div>

      {/* Modal 1: Zoho Books Connect Modal */}
      {connectingPlatform && connectingPlatform.id === 'zoho' && (
        <ZohoBooksConnectModal
          isOpen={Boolean(connectingPlatform)}
          onClose={() => setConnectingPlatform(null)}
          platform={connectingPlatform}
          onConnectSuccess={async newConn => {
            await loadConnections();
            setConnectingPlatform(null);
          }}
        />
      )}

      {/* Modal 2: TallyPrime Connect Modal */}
      {connectingPlatform && connectingPlatform.id === 'tally' && (
        <TallyPrimeConnectModal
          isOpen={Boolean(connectingPlatform)}
          onClose={() => setConnectingPlatform(null)}
          platform={connectingPlatform}
          onConnectSuccess={async newConn => {
            await loadConnections();
            setConnectingPlatform(null);
          }}
        />
      )}

      {/* Modal 3: Sync Settings & Disconnect Modal */}
      {managingConnection && (
        <SyncSettingsModal
          isOpen={Boolean(managingConnection)}
          onClose={() => setManagingConnection(null)}
          connection={managingConnection}
          platform={platforms.find(p => p.id === managingConnection.provider)}
          onUpdated={loadConnections}
          onOpenSyncHistory={() => {
            setManagingConnection(null);
            setIsSyncHistoryOpen(true);
          }}
          onOpenImportedData={() => {
            setManagingConnection(null);
            setIsNormalizedDataOpen(true);
          }}
          onSyncNow={() => {
            handleSyncNow(managingConnection);
          }}
          isSyncing={syncingProviderId === managingConnection.provider}
        />
      )}

      {/* Modal 4: Sync Summary Breakdown */}
      {syncSummary && (
        <SyncSummaryModal
          isOpen={Boolean(syncSummary)}
          onClose={() => setSyncSummary(null)}
          summary={syncSummary.summary}
          provider={syncSummary.provider}
          providerName={syncSummary.providerName}
          onViewImportedData={() => {
            setSyncSummary(null);
            setIsNormalizedDataOpen(true);
          }}
        />
      )}

      {/* Modal 5: Data Mapping & Normalization Rules */}
      <DataMappingModal
        isOpen={isDataMappingOpen}
        onClose={() => setIsDataMappingOpen(false)}
      />

      {/* Modal 6: Normalized Accounting Records Browser */}
      <NormalizedDataViewerModal
        isOpen={isNormalizedDataOpen}
        onClose={() => setIsNormalizedDataOpen(false)}
      />

      {/* Modal 7: Structured Manual Import Fallback */}
      <ManualImportModal
        isOpen={isManualImportOpen}
        onClose={() => setIsManualImportOpen(false)}
        onImportSuccess={() => {
          loadConnections();
        }}
      />

      {/* Modal 8: Chronological Sync History */}
      <SyncHistoryModal
        isOpen={isSyncHistoryOpen}
        onClose={() => setIsSyncHistoryOpen(false)}
      />
    </div>
  );
};
