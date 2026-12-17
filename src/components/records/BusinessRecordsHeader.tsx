import React, { useState } from 'react';
import { usePermissions } from '../../context/PermissionContext';
import { PageHeader } from '../ui/PageHeader';
import { Button } from '../ui/Button';
import { AnimatePresence, motion } from 'motion/react';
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
      <PageHeader
        eyebrow="Business records"
        eyebrowIcon={<FileCheck size={13} />}
        title="Business records"
        description="Keep your financial and compliance records organised by period, so MyCA can use them to work out obligations, reconcile figures and prepare each filing."
        actions={
          <>
            {onOpenAccountingSoftware && (
              <Button variant="ghost" leadingIcon={<Cable size={15} className="text-indigo-600" aria-hidden="true" />} onClick={onOpenAccountingSoftware}>
                Accounting software
              </Button>
            )}
            <Button variant="secondary" leadingIcon={<CalendarClock size={15} className="text-indigo-600" aria-hidden="true" />} onClick={onOpenSchedule}>
              Upload schedule
            </Button>
            <Button
              variant="primary"
              leadingIcon={<UploadCloud size={15} aria-hidden="true" />}
              onClick={onOpenUpload}
              disabled={!canUpload}
              disabledReason={canUpload ? undefined : `Uploading is not available for your role (${roleLabel}). Ask an owner or accountant.`}
            >
              Upload record
            </Button>
          </>
        }
      />

      {/* Statutory Guidance & Customer Responsibility Boundary Banner */}
      <div className="rounded-2xl bg-slate-900/[0.03] ring-1 ring-slate-900/[0.07] p-4 text-[12.5px] text-slate-600">
        <div className="flex items-start gap-3">
          <ShieldAlert size={18} className="text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-bold text-slate-800">
                User responsibility and evidence integrity
              </span>
              <button
                type="button"
                onClick={() => setShowTrustExplainer(!showTrustExplainer)}
                aria-expanded={showTrustExplainer}
                className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 inline-flex items-center gap-1"
              >
                <HelpCircle size={12} />
                <span>How MyCA classifies data trust</span>
              </button>
            </div>
            <p className="leading-relaxed text-slate-600">
              MyCA relies on information and records provided or connected by your business. You are responsible for ensuring that information submitted to MyCA is accurate, complete and up to date. Uploading a document does not mean MyCA has independently verified its authenticity or completeness.
            </p>

            <AnimatePresence initial={false}>
            {showTrustExplainer && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
              <div className="mt-3 pt-3 border-t border-slate-900/[0.07] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-[11px]">
                <div className="bg-white/80 p-2.5 rounded-lg border border-slate-900/[0.08]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>User-Provided Record</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Files uploaded directly by authorized business personnel. Authoritative customer submission.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-slate-900/[0.08]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span>System-Extracted Data</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Parsed values (transactions, GSTINs, credits/debits) extracted by algorithms from documents.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-slate-900/[0.08]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Reconciled / Cross-Checked</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Cross-referenced against secondary registers (e.g. Bank receipts matched to Sales Register).
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-slate-900/[0.08]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-teal-500" />
                    <span>Reviewed by You</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Entries manually inspected, reclassified, or approved by the business owner or accountant.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-slate-900/[0.08]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span>Conflicting / Missing Data</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    Variances flagged between books and statutory portals. Requires user review before filing.
                  </p>
                </div>

                <div className="bg-white/80 p-2.5 rounded-lg border border-slate-900/[0.08]">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    <span>Professional boundary</span>
                  </div>
                  <p className="text-slate-600 leading-snug">
                    MyCA organizes and analyzes client data; it does not perform external statutory audits or sign DSC certificates.
                  </p>
                </div>
              </div>
              </motion.div>
            )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
