import React from 'react';
import { Modal } from '../common/Modal';
import { RecordTransaction, SourceTraceability } from '../../types';
import { 
  FileText, 
  Layers, 
  ArrowDown, 
  ShieldCheck, 
  Hash, 
  ExternalLink,
  Clock,
  CheckCircle2,
  Info
} from 'lucide-react';

interface SourceTraceabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: RecordTransaction | null;
}

export const SourceTraceabilityModal: React.FC<SourceTraceabilityModalProps> = ({
  isOpen,
  onClose,
  transaction
}) => {
  if (!transaction) return null;

  const { sourceTraceability } = transaction;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Source Evidence & Traceability Chain"
      description="Cryptographic and operational audit trail linking filing values to original business records"
      maxWidth="lg"
      id="source-traceability-modal"
    >
      <div className="space-y-4 text-xs">
        {/* Transaction Summary Card */}
        <div className="p-3.5 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                transaction.type === 'CREDIT' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                {transaction.type}
              </span>
              <span className="font-mono text-slate-400 text-[11px]">{transaction.date}</span>
              <span className="text-slate-500">•</span>
              <span className="text-[11px] text-indigo-300 font-semibold">{transaction.category}</span>
            </div>
            <p className="font-mono font-semibold text-sm text-slate-100">{transaction.description}</p>
          </div>
          <div className="text-right sm:shrink-0">
            <span className="text-xl font-mono font-bold text-white">
              {transaction.type === 'CREDIT' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
            </span>
            <p className="text-[10px] font-mono text-slate-400">Ref: {transaction.referenceNumber}</p>
          </div>
        </div>

        {/* 4-Stage Traceability Pipeline */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider font-mono">
            <Layers size={14} className="text-indigo-600" />
            <span>Traceability Hierarchy (From Statutory Output to Raw Evidence)</span>
          </div>

          <div className="space-y-2 pt-1">
            {sourceTraceability.traceabilityChain.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 relative">
                {idx < sourceTraceability.traceabilityChain.length - 1 && (
                  <div className="absolute left-3.5 top-7 bottom-0 w-0.5 bg-indigo-200" />
                )}
                <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 shadow-2xs z-10">
                  {idx + 1}
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200 flex-1 shadow-2xs">
                  <p className="font-medium text-slate-800 leading-relaxed">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Source Citation Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg border border-slate-200 bg-white">
            <div className="text-[11px] font-semibold text-slate-500 mb-1">Authoritative Source Account</div>
            <p className="font-bold text-slate-900">{sourceTraceability.sourceName}</p>
            <p className="text-[11px] text-slate-500 font-mono mt-0.5">Masked Account: XXXX 4821</p>
          </div>

          <div className="p-3 rounded-lg border border-slate-200 bg-white">
            <div className="text-[11px] font-semibold text-slate-500 mb-1">Primary File & Page Citation</div>
            <p className="font-bold text-slate-900 truncate">{sourceTraceability.recordDocumentName}</p>
            <p className="text-[11px] text-indigo-700 font-mono mt-0.5 font-semibold">
              {sourceTraceability.referenceDetail}
            </p>
          </div>
        </div>

        {/* Statutory Integrity Note */}
        <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-2.5">
          <Info size={15} className="text-blue-600 shrink-0 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Evidence Citation Guarantee:</strong> In case of departmental tax inquiries or statutory audit, this transaction maps directly to the uploaded customer statement citation above. Raw binary files are cryptographically pinned in the secure cloud vault.
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Close Traceability Inspector
          </button>
        </div>
      </div>
    </Modal>
  );
};
