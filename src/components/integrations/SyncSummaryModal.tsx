import React from 'react';
import { Modal } from '../common/Modal';
import { SyncSummaryMetrics, AccountingProviderId } from '../../types/integrations';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  CheckCircle2, 
  FileText, 
  Receipt, 
  CreditCard, 
  Users, 
  Building2, 
  AlertTriangle,
  ArrowRight,
  Database,
  Info
} from 'lucide-react';

interface SyncSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  summary: SyncSummaryMetrics | null;
  provider: AccountingProviderId;
  providerName: string;
  onViewImportedData: () => void;
}

export const SyncSummaryModal: React.FC<SyncSummaryModalProps> = ({
  isOpen,
  onClose,
  summary,
  provider,
  providerName,
  onViewImportedData
}) => {
  if (!summary) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Synchronization Complete"
      description={`Latest accounting data ingested from ${providerName}`}
      maxWidth="md"
      id="sync-summary-modal"
    >
      <div className="space-y-5">
        {/* Success Header */}
        <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 shrink-0">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-emerald-950">
              Synced successfully
            </h4>
            <p className="text-xs text-emerald-800 mt-0.5">
              Completed on <span className="font-mono font-medium">{summary.completedAt}</span> ({summary.durationSeconds}s elapsed)
            </p>
          </div>
        </div>

        {/* Breakdown Metric Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {/* Invoices */}
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-mono font-bold uppercase">Invoices</span>
              <FileText size={13} className="text-indigo-600" />
            </div>
            <div className="text-xl font-bold font-mono text-slate-900">
              {summary.invoicesImported.toLocaleString()}
            </div>
            <p className="text-[10px] text-slate-500">Sales vouchers & outward</p>
          </div>

          {/* Purchases */}
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-mono font-bold uppercase">Purchases</span>
              <Receipt size={13} className="text-blue-600" />
            </div>
            <div className="text-xl font-bold font-mono text-slate-900">
              {summary.purchaseRecordsImported.toLocaleString()}
            </div>
            <p className="text-[10px] text-slate-500">Vendor bills & inward</p>
          </div>

          {/* Expenses */}
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-mono font-bold uppercase">Expenses</span>
              <CreditCard size={13} className="text-purple-600" />
            </div>
            <div className="text-xl font-bold font-mono text-slate-900">
              {summary.expensesImported.toLocaleString()}
            </div>
            <p className="text-[10px] text-slate-500">Operational disbursements</p>
          </div>

          {/* Customers */}
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-mono font-bold uppercase">Customers</span>
              <Users size={13} className="text-emerald-600" />
            </div>
            <div className="text-xl font-bold font-mono text-slate-900">
              {summary.customersImported.toLocaleString()}
            </div>
            <p className="text-[10px] text-slate-500">Debtors & trade accounts</p>
          </div>

          {/* Vendors */}
          <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-mono font-bold uppercase">Vendors</span>
              <Building2 size={13} className="text-amber-600" />
            </div>
            <div className="text-xl font-bold font-mono text-slate-900">
              {summary.vendorsImported.toLocaleString()}
            </div>
            <p className="text-[10px] text-slate-500">Suppliers & creditors</p>
          </div>

          {/* Records Requiring Review */}
          <div className="p-3 bg-amber-50/70 rounded-xl border border-amber-200 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-amber-700">
              <span className="text-[10px] font-mono font-bold uppercase">Needs Review</span>
              <AlertTriangle size={13} className="text-amber-600" />
            </div>
            <div className="text-xl font-bold font-mono text-amber-900">
              {summary.recordsRequiringReview}
            </div>
            <p className="text-[10px] text-amber-700 font-medium">HSN / POS discrepancies</p>
          </div>
        </div>

        {/* Review Notes Details */}
        {summary.reviewNotes && summary.reviewNotes.length > 0 && (
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
            <span className="font-bold text-slate-800 text-[11px] block">
              Items Flagged for Review:
            </span>
            <ul className="space-y-1 text-slate-600 text-[11px]">
              {summary.reviewNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Demo Isolation Notice */}
        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200/80 flex items-center gap-2 text-slate-500 text-[11px]">
          <Info size={13} className="text-slate-400 shrink-0" />
          <span>Demo Data: In production, metrics populate strictly from verified backend API extraction.</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onViewImportedData();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
          >
            <span>View Imported Data</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </Modal>
  );
};
