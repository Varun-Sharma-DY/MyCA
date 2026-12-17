import React from 'react';
import { Modal } from '../common/Modal';
import { integrationsService } from '../../services/integrationsService';
import { SyncHistoryEntry } from '../../types/integrations';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  History, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  RefreshCw,
  Info
} from 'lucide-react';
import { ScrollArea } from '../ui/ScrollArea';

interface SyncHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  connectionId?: string;
}

export const SyncHistoryModal: React.FC<SyncHistoryModalProps> = ({
  isOpen,
  onClose,
  connectionId
}) => {
  const history = integrationsService.getSyncHistory(connectionId);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Accounting Synchronization History"
      description="Chronological audit log of automated and manual accounting data streams"
      maxWidth="md"
      id="sync-history-modal"
    >
      <div className="space-y-4">
        {/* Header summary note */}
        <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
          <span className="text-slate-600">
            Total Ingestion Runs: <strong className="text-slate-900 font-mono">{history.length}</strong>
          </span>
          <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
            96% SUCCESS RATE
          </span>
        </div>

        {/* Chronological Log List */}
        <ScrollArea axis="y" className="divide-y divide-slate-100 border border-slate-200 rounded-xl max-h-96">
          {history.map(entry => (
            <div key={entry.id} className="p-3.5 bg-white hover:bg-slate-50/80 transition-colors space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AccountingPlatformLogo provider={entry.provider} size="sm" />
                  <div>
                    <span className="font-bold text-slate-900 text-xs font-mono">
                      {entry.timestamp}
                    </span>
                    <span className="text-[10px] text-slate-400 block font-mono">
                      Trigger: {entry.triggeredBy === 'SCHEDULED' ? 'Automated Daily Sync' : 'Manual Trigger'}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  {entry.status === 'SUCCESS' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 size={10} />
                      <span>Successful</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      <AlertTriangle size={10} />
                      <span>Failed</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <span>
                  Records Ingested: <strong className="font-mono text-slate-900 font-bold">{entry.recordsImported.toLocaleString()}</strong>
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Duration: {entry.durationSeconds}s
                </span>
              </div>

              {entry.errorMessage && (
                <div className="p-2 bg-rose-50 rounded border border-rose-200 text-rose-800 text-[11px] flex items-start gap-1.5">
                  <AlertTriangle size={12} className="text-rose-600 shrink-0 mt-0.5" />
                  <span><strong>Failure Cause:</strong> {entry.errorMessage}</span>
                </div>
              )}
            </div>
          ))}
        </ScrollArea>

        {/* Footer */}
        <div className="flex items-center justify-end pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};
