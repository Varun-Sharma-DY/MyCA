import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { 
  AccountingConnection, 
  SyncFrequency,
  AccountingIntegrationMeta 
} from '../../types/integrations';
import { integrationsService } from '../../services/integrationsService';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  RefreshCw, 
  Calendar, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  History, 
  Database,
  Trash2,
  Lock,
  Clock
} from 'lucide-react';
import { buttonClasses } from '../ui/Button';
import { SpinIcon } from '../ui/SpinIcon';

interface SyncSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  connection: AccountingConnection;
  platform?: AccountingIntegrationMeta;
  onUpdated: () => void;
  onOpenSyncHistory: () => void;
  onOpenImportedData: () => void;
  onSyncNow: () => void;
  isSyncing?: boolean;
}

export const SyncSettingsModal: React.FC<SyncSettingsModalProps> = ({
  isOpen,
  onClose,
  connection,
  platform,
  onUpdated,
  onOpenSyncHistory,
  onOpenImportedData,
  onSyncNow,
  isSyncing = false
}) => {
  const [frequency, setFrequency] = useState<SyncFrequency>(connection.syncFrequency || 'DAILY');
  const [isSaving, setIsSaving] = useState(false);
  const [showDisconnectConfirm, setShowDisconnectConfirm] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);

  const handleSaveFrequency = async (newFreq: SyncFrequency) => {
    setFrequency(newFreq);
    setIsSaving(true);
    try {
      await integrationsService.updateSyncSettings(connection.businessId, connection.provider, newFreq);
      onUpdated();
    } catch {
      // ignore
    } finally {
      setIsSaving(false);
    }
  };

  const handleDisconnect = async () => {
    setIsDisconnecting(true);
    try {
      await integrationsService.disconnectPlatform(connection.businessId, connection.provider);
      onUpdated();
      setShowDisconnectConfirm(false);
      onClose();
    } catch {
      // ignore
    } finally {
      setIsDisconnecting(false);
    }
  };

  const summary = connection.lastSyncSummary;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${connection.providerName} Sync Settings`}
      description="Manage automated synchronization frequency, audit logs, and connection lifecycle"
      maxWidth="md"
      id="sync-settings-modal"
    >
      <div className="space-y-5">
        {/* Header Summary */}
        <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <AccountingPlatformLogo provider={connection.provider} size="sm" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  {connection.organizationName || 'Connected Organization'}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-bold">
                  CONNECTED
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Last synced: <span className="font-mono text-slate-700 font-medium">{connection.lastSyncAt || 'Never'}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSyncNow}
            disabled={isSyncing}
            className={buttonClasses('primary', 'sm')}
          >
            <SpinIcon spinning={isSyncing}><RefreshCw size={12} /></SpinIcon>
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>

        {/* 1. Sync Frequency Selection */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p id="sync-frequency-label" className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
              Synchronization Frequency
            </p>
            {isSaving && <span className="text-[10px] text-indigo-600 font-mono">Saving...</span>}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-labelledby="sync-frequency-label">
            {(['MANUAL', 'DAILY', 'WEEKLY', 'MONTHLY'] as SyncFrequency[]).map(freq => (
              <button
                key={freq}
                type="button"
                aria-pressed={frequency === freq}
                onClick={() => handleSaveFrequency(freq)}
                className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-[border-color,background-color,color,box-shadow,opacity] text-center cursor-pointer ${
                  frequency === freq
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {freq === 'DAILY' ? 'Daily (Default)' : freq.charAt(0) + freq.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          {/* Statutory Timing Boundary Disclaimer */}
          <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200 text-xs text-amber-900 leading-relaxed">
            <span className="font-bold block mb-0.5">Notice on Statutory Timelines:</span>
            Sync frequency controls how often MyCA retrieves accounting data. It does not change statutory compliance deadlines.
          </div>
        </div>

        {/* 2. Last Sync Performance Summary Metrics */}
        {summary && (
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                Latest Import Metrics
              </span>
              <button
                type="button"
                onClick={onOpenImportedData}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                View Imported Data &rarr;
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 font-mono block">INVOICES</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {summary.invoicesImported}
                </span>
              </div>
              <div className="p-2 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 font-mono block">PURCHASES</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {summary.purchaseRecordsImported}
                </span>
              </div>
              <div className="p-2 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] text-slate-400 font-mono block">EXPENSES</span>
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {summary.expensesImported}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
              <span>Requiring Review: <strong className="text-amber-700">{summary.recordsRequiringReview} records</strong></span>
              <span>Duration: <strong className="font-mono text-slate-700">{summary.durationSeconds}s</strong></span>
            </div>
          </div>
        )}

        {/* 3. Operational Shortcuts */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onOpenSyncHistory}
            className={buttonClasses('secondary', 'md', 'justify-center')}
          >
            <History size={13} className="text-slate-500" />
            <span>View Sync History</span>
          </button>
          <button
            type="button"
            onClick={onOpenImportedData}
            className={buttonClasses('secondary', 'md', 'justify-center')}
          >
            <Database size={13} className="text-slate-500" />
            <span>Browse Normalized Data</span>
          </button>
        </div>

        {/* 4. Disconnect Action & Confirmation Dialog */}
        <div className="pt-3 border-t border-slate-200">
          {!showDisconnectConfirm ? (
            <button
              type="button"
              onClick={() => setShowDisconnectConfirm(true)}
              className="inline-flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-800 font-semibold"
            >
              <Trash2 size={13} />
              <span>Disconnect {connection.providerName}</span>
            </button>
          ) : (
            <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-900 font-bold text-xs">
                <AlertTriangle size={15} className="text-rose-600 shrink-0" />
                <span>Disconnect accounting software?</span>
              </div>
              <p className="text-xs text-rose-800 leading-relaxed">
                Disconnecting will stop future synchronization. Previously imported records will remain in MyCA according to your data-retention policy.
              </p>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowDisconnectConfirm(false)}
                  className={buttonClasses('secondary', 'sm')}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDisconnect}
                  disabled={isDisconnecting}
                  className={buttonClasses('danger', 'sm')}
                >
                  {isDisconnecting ? 'Disconnecting...' : 'Disconnect'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
