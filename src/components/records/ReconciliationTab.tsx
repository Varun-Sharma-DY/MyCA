import React, { useState } from 'react';
import { ReconciliationStream } from '../../types';
import { ReconciliationCenterPanel } from '../reconciliation/ReconciliationCenterPanel';
import type { RecordExecutionData } from '../../hooks/useRecordExecutionData';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  HelpCircle,
  FileSpreadsheet,
  Building2,
  Layers,
  Info
} from 'lucide-react';

interface ReconciliationTabProps {
  reconciliations: ReconciliationStream[];
  onOpenUpload: () => void;
  onNavigateToBusinessProfile?: () => void;
  /** Item-level discrepancies and their resolution flow. */
  exec?: RecordExecutionData;
}

export const ReconciliationTab: React.FC<ReconciliationTabProps> = ({
  reconciliations,
  onOpenUpload,
  onNavigateToBusinessProfile,
  exec
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'ACTION_NEEDED' | 'MATCHED'>('ALL');
  const [isReRunning, setIsReRunning] = useState<boolean>(false);

  const filteredRecons = reconciliations.filter(r => {
    if (activeFilter === 'ACTION_NEEDED') {
      return r.status === 'CONFLICT' || r.status === 'PARTIALLY_MATCHED' || r.status === 'NEEDS_REVIEW';
    }
    if (activeFilter === 'MATCHED') {
      return r.status === 'MATCHED';
    }
    return true;
  });

  const conflictsCount = reconciliations.filter(r => r.status === 'CONFLICT' || r.status === 'PARTIALLY_MATCHED').length;
  const matchedCount = reconciliations.filter(r => r.status === 'MATCHED').length;

  const handleReRun = () => {
    setIsReRunning(true);
    setTimeout(() => {
      setIsReRunning(false);
    }, 600);
  };

  return (
    <div className="space-y-4 text-xs">
      {exec && <ReconciliationCenterPanel exec={exec} />}

      {exec && (
        <div className="pt-2">
          <h3 className="font-bold text-slate-900 text-sm">Aggregate comparisons</h3>
          <p className="text-slate-500 text-xs mt-0.5">Totals from each pair of sources. The items above are the individual differences behind them.</p>
        </div>
      )}

      {/* Overview & Action Controls */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900 text-sm">
            Statutory Reconciliation Engine
          </h3>
          <p className="text-slate-500 text-xs mt-0.5">
            Cross-verifies banking, ERP accounting ledgers, and government tax returns to identify discrepancies before statutory filings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Status Filter Chips */}
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-100">
            <button
              type="button"
              onClick={() => setActiveFilter('ALL')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeFilter === 'ALL' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              All ({reconciliations.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('ACTION_NEEDED')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeFilter === 'ACTION_NEEDED' ? 'bg-amber-100 text-amber-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Action Needed ({conflictsCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('MATCHED')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                activeFilter === 'MATCHED' ? 'bg-emerald-100 text-emerald-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Matched ({matchedCount})
            </button>
          </div>

          <button
            type="button"
            onClick={handleReRun}
            disabled={isReRunning}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold"
          >
            <RefreshCw size={13} className={isReRunning ? 'animate-spin text-indigo-600' : 'text-slate-500'} />
            <span>{isReRunning ? 'Cross-Checking...' : 'Re-run Comparison'}</span>
          </button>
        </div>
      </div>

      {/* Discrepancy Guidance Note */}
      {conflictsCount > 0 && (
        <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/70 text-amber-950 flex items-start gap-3">
          <AlertTriangle size={17} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold">
              Action Required: Information Requires Reconciliation
            </span>
            <p className="leading-relaxed text-amber-900">
              The available records contain a discrepancy that should be reviewed before relying on this information for compliance. Cross-check unrecorded client advances, unpresented bank cheques, or profile turnover limits below.
            </p>
          </div>
        </div>
      )}

      {/* Reconciliation Comparison Cards */}
      <div className="space-y-3">
        {filteredRecons.map(recon => {
          const isConflict = recon.status === 'CONFLICT';
          const isPartial = recon.status === 'PARTIALLY_MATCHED';
          const isMatched = recon.status === 'MATCHED';

          return (
            <div
              key={recon.id}
              className={`bg-white rounded-xl border p-4 shadow-2xs transition-all ${
                isConflict
                  ? 'border-rose-300 bg-rose-50/20'
                  : isPartial
                  ? 'border-amber-300 bg-amber-50/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono font-bold text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      {recon.period}
                    </span>
                    <span className="font-bold text-slate-900 text-sm">
                      {recon.title}
                    </span>
                  </div>
                </div>

                <div>
                  {isMatched ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 size={13} />
                      <span>Reconciled & Matched</span>
                    </span>
                  ) : isConflict ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-rose-100 text-rose-800 border border-rose-200">
                      <AlertTriangle size={13} />
                      <span>Variance Detected</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-amber-100 text-amber-800 border border-amber-200">
                      <AlertTriangle size={13} />
                      <span>Partially Matched</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Source Comparison Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-3 border-b border-slate-100">
                {/* Source A */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase font-mono">
                    Source A (Primary Stream)
                  </div>
                  <div className="font-bold text-slate-900 leading-snug">{recon.sourceA.name}</div>
                  {recon.sourceA.recordName && (
                    <div className="text-[10px] text-slate-500 truncate" title={recon.sourceA.recordName}>
                      {recon.sourceA.recordName}
                    </div>
                  )}
                  <div className="pt-1 font-mono text-base font-bold text-slate-900">
                    ₹{recon.sourceA.totalAmount.toLocaleString('en-IN')}
                    <span className="text-xs text-slate-400 font-normal ml-1">
                      ({recon.sourceA.count} records)
                    </span>
                  </div>
                </div>

                {/* Source B */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase font-mono">
                    Source B (Verification Stream)
                  </div>
                  <div className="font-bold text-slate-900 leading-snug">{recon.sourceB.name}</div>
                  {recon.sourceB.recordName && (
                    <div className="text-[10px] text-slate-500 truncate" title={recon.sourceB.recordName}>
                      {recon.sourceB.recordName}
                    </div>
                  )}
                  <div className="pt-1 font-mono text-base font-bold text-slate-900">
                    ₹{recon.sourceB.totalAmount.toLocaleString('en-IN')}
                    <span className="text-xs text-slate-400 font-normal ml-1">
                      ({recon.sourceB.count} records)
                    </span>
                  </div>
                </div>

                {/* Net Variance */}
                <div className={`p-3 rounded-lg border space-y-1 flex flex-col justify-between ${
                  recon.varianceAmount > 0
                    ? 'bg-rose-50/50 border-rose-200'
                    : 'bg-emerald-50/50 border-emerald-200'
                }`}>
                  <div>
                    <div className="text-[10px] font-semibold uppercase font-mono text-slate-500">
                      Variance / Discrepancy Delta
                    </div>
                    <div className={`pt-1 font-mono text-xl font-extrabold ${
                      recon.varianceAmount > 0 ? 'text-rose-700' : 'text-emerald-700'
                    }`}>
                      {recon.varianceAmount === 0 ? '₹0.00' : `₹${recon.varianceAmount.toLocaleString('en-IN')}`}
                    </div>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    Compared: {new Date(recon.lastComparedAt).toLocaleDateString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Discrepancy & Resolution Recommendation */}
              <div className="pt-3 space-y-2">
                {recon.discrepancyNote && (
                  <div className="text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Audit Finding: </strong>
                    {recon.discrepancyNote}
                  </div>
                )}

                {recon.resolutionRecommendation && (
                  <div className="p-2.5 rounded-lg bg-indigo-50/60 border border-indigo-100 text-indigo-950 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="leading-snug">
                      <strong className="text-indigo-900">Recommended Resolution: </strong>
                      {recon.resolutionRecommendation}
                    </div>

                    {recon.streamType === 'PROFILE_VS_RECORDS' && onNavigateToBusinessProfile && (
                      <button
                        type="button"
                        onClick={onNavigateToBusinessProfile}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded bg-indigo-600 text-white font-bold hover:bg-indigo-700 shrink-0 self-start sm:self-center"
                      >
                        <span>Update Business Profile</span>
                        <ArrowRight size={11} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
