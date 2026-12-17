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
import { resourceCache, cacheKeys } from '../../hooks/resourceCache';
import { SyncHistoryModal } from './SyncHistoryModal';
import { PageHeader } from '../ui/PageHeader';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Button } from '../ui/Button';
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
import { ScrollArea } from '../ui/ScrollArea';

interface AccountingSoftwareViewProps {
  onNavigateToBusinessProfile?: () => void;
  onNavigateToRecordsRepository?: () => void;
  /** 'embedded' when shown as a tab inside another page (no page-level title). */
  variant?: 'page' | 'embedded';
}

export const AccountingSoftwareView: React.FC<AccountingSoftwareViewProps> = ({
  onNavigateToBusinessProfile,
  onNavigateToRecordsRepository,
  variant = 'page'
}) => {
  const { activeBusiness } = useBusiness();
  const businessId = activeBusiness?.id || 'demo-b1';

  // Platforms and Connections state
  const platforms = useMemo(() => integrationsService.getSupportedPlatforms(), []);
  const [connections, setConnections] = useState<AccountingConnection[]>(() => resourceCache.get<AccountingConnection[]>(cacheKeys.connections(businessId)) ?? []);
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
  const openVariances = varianceChecks.filter(v => v.reconciliationStatus !== 'RECONCILED');
  const variancePeriod = varianceChecks[0]?.period;

  // Load connections
  const loadConnections = async () => {
    try {
      const conns = await integrationsService.getConnections(businessId);
      resourceCache.set(cacheKeys.connections(businessId), conns);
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
      {/* 1. Header */}
      {variant === 'page' ? (
        <PageHeader
          eyebrow="Accounting software"
          eyebrowIcon={<ShieldCheck size={13} />}
          meta={<span className="text-[11px] font-semibold text-slate-500">Read-only connections</span>}
          title="Accounting Software"
          description="Connect your accounting software so MyCA can use your books for compliance analysis and reconciliation. Connections only read data; MyCA never writes to your books."
          actions={
            <>
              <Button variant="secondary" leadingIcon={<UploadCloud size={15} className="text-indigo-600" aria-hidden="true" />} onClick={() => setIsManualImportOpen(true)}>
                Import Manually
              </Button>
              <Button variant="primary" magnetic leadingIcon={<Plus size={15} aria-hidden="true" />} onClick={() => {
                  // Open first available unconnected platform or Zoho by default
                  const zoho = platforms.find(p => p.id === 'zoho');
                  if (zoho) setConnectingPlatform(zoho);
                }}>
                Connect Accounting Software
              </Button>
            </>
          }
        />
      ) : (
        <div className="glass flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <ShieldCheck size={17} className="text-teal-600" aria-hidden="true" />
              Accounting Software
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">Read-only connections that let MyCA use your books for compliance analysis and reconciliation.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" leadingIcon={<UploadCloud size={14} className="text-indigo-600" aria-hidden="true" />} onClick={() => setIsManualImportOpen(true)}>
              Import Manually
            </Button>
            <Button variant="soft" size="sm" leadingIcon={<Plus size={14} aria-hidden="true" />} onClick={() => {
                  // Open first available unconnected platform or Zoho by default
                  const zoho = platforms.find(p => p.id === 'zoho');
                  if (zoho) setConnectingPlatform(zoho);
                }}>
              Connect software
            </Button>
          </div>
        </div>
      )}

      {/* 2. Secondary Navigation / Tooling Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsNormalizedDataOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white/85 px-3 font-semibold text-slate-700 ring-1 ring-inset ring-slate-900/[0.1] transition-colors hover:bg-white hover:ring-indigo-300"
          >
            <Database size={13} className="text-indigo-600" />
            <span>Browse Normalized Records</span>
          </button>
          <button
            type="button"
            onClick={() => setIsDataMappingOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white/85 px-3 font-semibold text-slate-700 ring-1 ring-inset ring-slate-900/[0.1] transition-colors hover:bg-white hover:ring-indigo-300"
          >
            <GitFork size={13} className="text-blue-600" />
            <span>Data Mapping Rules</span>
          </button>
          <button
            type="button"
            onClick={() => setIsSyncHistoryOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-white/85 px-3 font-semibold text-slate-700 ring-1 ring-inset ring-slate-900/[0.1] transition-colors hover:bg-white hover:ring-indigo-300"
          >
            <History size={13} className="text-slate-500" />
            <span>Sync History</span>
          </button>
        </div>

        <span className="text-[11.5px] font-medium text-slate-500">
          Business: {activeBusiness?.legalName ?? '—'}
        </span>
      </div>

      {/* 3. Multi-Source Reconciliation with Uploaded Records Banner */}
      <div className="glass rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                <Layers size={15} className="text-indigo-600" />
                <span>Multi-Source Cross-Check & Reconciliation</span>
              </h3>
              {openVariances.length > 0 ? (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                  {openVariances.length} difference{openVariances.length === 1 ? '' : 's'} found
                </span>
              ) : (
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-800 ring-1 ring-teal-200">
                  All sources agree
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              Cross-referencing connected accounting software against uploaded registers and bank receipts.
            </p>
          </div>

          {variancePeriod && (
            <span className="hidden text-[11px] font-semibold text-slate-500 sm:inline-block">
              Period: {variancePeriod}
            </span>
          )}
        </div>

        {/* Source Comparison Table */}
        <ScrollArea className="rounded-xl ring-1 ring-slate-900/[0.08] text-xs">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <caption className="sr-only">Comparison of the same figures across accounting software, uploaded registers and bank receipts</caption>
            <thead className="bg-slate-900/[0.035] text-[11px] font-bold uppercase tracking-wide text-slate-600 border-b border-slate-900/[0.08]">
              <tr>
                <th scope="col" className="py-2 px-3">Metric</th>
                <th scope="col" className="py-2 px-3 text-right">Accounting Software</th>
                <th scope="col" className="py-2 px-3 text-right">Uploaded Register</th>
                <th scope="col" className="py-2 px-3 text-right">Bank Receipts</th>
                <th scope="col" className="py-2 px-3 text-right">Difference</th>
                <th scope="col" className="py-2 px-3 text-center">Status</th>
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
                    ₹{(vc.zohoAmount || vc.tallyAmount || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-700">
                    ₹{vc.uploadedRegisterAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono text-slate-700">
                    ₹{vc.bankLinkedReceiptsAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold whitespace-nowrap">
                    {vc.varianceAmount > 0 ? (
                      <span className="text-amber-700">+₹{vc.varianceAmount.toLocaleString('en-IN')}</span>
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
        </ScrollArea>

        {/* Non-accusatory guidance, from the actual comparison above */}
        {openVariances.length > 0 && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-50/80 p-3 text-xs text-amber-950 ring-1 ring-amber-200/80">
            <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
            <span className="leading-relaxed">
              <strong>Sources differ.</strong> {openVariances[0].guidanceNote}
              {openVariances.length > 1 ? ` ${openVariances.length - 1} more figure${openVariances.length - 1 === 1 ? '' : 's'} in the table above also differ${openVariances.length - 1 === 1 ? 's' : ''}.` : ''}
            </span>
          </div>
        )}
      </div>

      {/* 4. Directory Header & Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Supported Accounting Platforms
            </h2>
            <p className="text-xs text-slate-500">
              Only trusted platforms explicitly approved by MyCA are displayed
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {/* Search Bar */}
            <div className="relative w-full sm:w-56">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search software, e.g. Tally"
                aria-label="Search accounting software"
                className="h-9 w-full rounded-xl border border-slate-300/80 bg-white/90 pl-8 pr-3 text-[13px] placeholder:text-slate-400"
              />
            </div>

            {/* Filters */}
            <SegmentedControl<'ALL' | 'CONNECTED' | 'AVAILABLE' | 'COMING_SOON'>
              size="sm"
              ariaLabel="Filter accounting platforms"
              value={activeFilter}
              onChange={setActiveFilter}
              options={[
                { value: 'ALL', label: 'All' },
                { value: 'CONNECTED', label: 'Connected', count: connectedSoftware.length },
                { value: 'AVAILABLE', label: 'Available' },
                { value: 'COMING_SOON', label: 'Coming Soon' }
              ]}
            />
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
                MyCA only connects to the platforms listed here. Please do not enter credentials or API keys into any external tools.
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
      <div className="login-canvas ink-surface rounded-2xl p-5 sm:p-6 text-white shadow-[0_20px_40px_-24px_rgb(10_20_60/0.6)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.09em] text-teal-300">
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
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white/10 px-4 text-xs font-bold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/15 shrink-0 self-start sm:self-center"
          >
            <FileSpreadsheet size={14} aria-hidden="true" />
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
