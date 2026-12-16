import React, { useState } from 'react';
import { usePermissions } from '../../context/PermissionContext';
import {
  ShieldAlert,
  UploadCloud,
  CalendarClock,
  Info,
  CheckCircle2,
  FileCheck,
  AlertCircle,
  HelpCircle,
  Cable
} from 'lucide-react';

interface BusinessRecordsHeaderProps {
  onOpenUpload: () => void;
  onOpenSchedule: () => void;
  onOpenAccountingSoftware?: () => void;
}

export const BusinessRecordsHeader: React.FC<BusinessRecordsHeaderProps> = ({
  onOpenUpload,
  onOpenSchedule,
  onOpenAccountingSoftware
}) => {
  const [showTrustExplainer, setShowTrustExplainer] = useState(false);
  const { can, roleLabel } = usePermissions();
  const canUpload = can('records.upload');

  return (
    <div className="space-y-4">
      {/* Top Title & Primary Actions */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="text-[11px] font-bold tracking-wide uppercase font-mono px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
              Authoritative Records Repository
            </span>
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
              Audit-Ready Evidence
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Business Records
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
            Keep your financial and compliance records organized so MyCA can use them to identify obligations, reconcile information and prepare compliance workflows.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          {onOpenAccountingSoftware && (
            <button
              type="button"
              onClick={onOpenAccountingSoftware}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-2xs transition-colors"
            >
              <Cable size={14} className="text-indigo-600" />
              <span>Accounting Software</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSchedule}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-2xs transition-colors"
          >
            <CalendarClock size={14} className="text-indigo-600" />
            <span>Upload Schedule</span>
          </button>

          <button
            type="button"
            onClick={onOpenUpload}
            disabled={!canUpload}
            title={canUpload ? undefined : `Not available for your role (${roleLabel}).`}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <UploadCloud size={14} />
            <span>Upload Record</span>
          </button>
        </div>
      </div>

      {/* Statutory Guidance & Customer Responsibility Boundary Banner */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 shadow-2xs">
        <div className="flex items-start gap-3">
          <ShieldAlert size={18} className="text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-bold text-amber-950">
                User Responsibility & Evidence Integrity Boundary
              </span>
              <button
                type="button"
                onClick={() => setShowTrustExplainer(!showTrustExplainer)}
                className="text-[11px] font-semibold text-amber-800 hover:text-amber-950 underline inline-flex items-center gap-1"
              >
                <HelpCircle size={12} />
                <span>How MyCA classifies data trust</span>
              </button>
            </div>
            <p className="text-amber-850 leading-relaxed">
              MyCA relies on information and records provided or connected by your business. You are responsible for ensuring that information submitted to MyCA is accurate, complete and up to date. Uploading a document does not mean MyCA has independently verified its authenticity or completeness.
            </p>

            {showTrustExplainer && (
              <div className="mt-3 pt-3 border-t border-amber-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-[11px] animate-in fade-in">
                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/80">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>User-Provided Record</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Files uploaded directly by authorized business personnel. Authoritative customer submission.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/80">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>System-Extracted Data</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Parsed values (transactions, GSTINs, credits/debits) extracted by algorithms from documents.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/80">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Reconciled / Cross-Checked</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Cross-referenced against secondary registers (e.g. Bank receipts matched to Sales Register).
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/80">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-teal-500" />
                    <span>Reviewed by You</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Entries manually inspected, reclassified, or approved by the business owner or accountant.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/80">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span>Conflicting / Missing Data</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Variances flagged between books and statutory portals. Requires user review before filing.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-amber-200/80">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span>Professional Boundary</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    MyCA organizes and analyzes client data; it does not perform external statutory audits or sign DSC certificates.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
