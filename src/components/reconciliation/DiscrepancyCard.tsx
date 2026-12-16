import React from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, Lightbulb, RotateCcw } from 'lucide-react';
import { ReconciliationDiscrepancy, isOpenDiscrepancy } from '../../types';
import { ReconciliationStatusBadge } from './ReconciliationStatusBadge';
import { SourceRefLine } from '../common/ProvenanceBadge';
import { RESOLUTION_KIND_LABEL } from '../../services/reconciliationService';
import { rankDiscrepancyValues } from '../../services/trustHierarchy';
import { TierBadge } from '../common/TierBadge';
import { usePermissions } from '../../context/PermissionContext';

interface DiscrepancyCardProps {
  discrepancy: ReconciliationDiscrepancy;
  onResolve?: (d: ReconciliationDiscrepancy) => void;
  onReopen?: (d: ReconciliationDiscrepancy) => void;
  /** Names of the compliances this discrepancy affects, shown as context. */
  complianceLabels?: string[];
}

const SOURCE_LABEL: Record<string, string> = {
  BANK: 'Bank', SALES: 'Sales', PURCHASE: 'Purchase', INVOICE: 'Invoice', ACCOUNTING_SOFTWARE: 'Accounting software',
  GST: 'GST', TDS: 'TDS', PAYROLL: 'Payroll', GOVERNMENT_NOTICE: 'Government notice', USER_ENTERED: 'User-entered'
};

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/**
 * One discrepancy: what conflicts, which sources say what (with references),
 * the period/amount, and a suggested next action. It never resolves anything
 * on its own — resolution is a recorded user decision shown beside, not over,
 * the original conflicting values.
 */
export const DiscrepancyCard: React.FC<DiscrepancyCardProps> = ({ discrepancy: d, onResolve, onReopen, complianceLabels }) => {
  const open = isOpenDiscrepancy(d);
  const { can, roleLabel } = usePermissions();
  const canResolve = can('reconciliation.resolve');
  const ranked = rankDiscrepancyValues(d.values);
  const showRanking = d.status !== 'MATCHED' && new Set(ranked.map(v => v.tier)).size > 1;
  const border = d.status === 'MATCHED' ? 'border-slate-200'
    : d.resolution ? 'border-slate-200 bg-slate-50/50'
    : d.status === 'CONFLICT' || d.status === 'DUPLICATE' || d.status === 'MISSING' ? 'border-rose-200 bg-rose-50/20'
    : 'border-amber-200 bg-amber-50/20';

  return (
    <div className={`rounded-xl border p-4 shadow-2xs text-xs space-y-3 ${border}`} id={`discrepancy-${d.id}`}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <ReconciliationStatusBadge status={d.status} />
            {d.resolution && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                <CheckCircle2 size={10} className="text-emerald-600" /> Resolved by you
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500">
              <CalendarDays size={10} /> {d.periodLabel}{d.date ? ` · ${new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}` : ''}
            </span>
          </div>
          <h4 className="text-sm font-bold text-slate-900 leading-snug">{d.title}</h4>
        </div>
        {d.amount !== undefined && d.status !== 'MATCHED' && (
          <div className="sm:text-right shrink-0">
            <span className="block text-[10px] uppercase font-mono text-slate-500">Difference</span>
            <span className="font-mono text-base font-extrabold text-rose-700">{inr(d.amount)}</span>
          </div>
        )}
      </div>

      <p className="text-slate-700 leading-relaxed"><strong className="text-slate-900">What conflicts: </strong>{d.whatConflicts}</p>

      <div className={`grid gap-2 ${d.values.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {ranked.map((v, i) => (
          <div key={i} className="min-w-0 rounded-xl bg-white/85 p-3 ring-1 ring-slate-900/[0.08] space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <span className="text-[10px] font-semibold uppercase font-mono text-slate-500">{SOURCE_LABEL[v.sourceType] ?? v.sourceType}</span>
              <TierBadge tier={v.tier} withRank />
            </div>
            <p className="font-bold text-slate-900 leading-snug [overflow-wrap:anywhere]">{v.sourceLabel}</p>
            <p className="font-mono text-sm font-bold text-slate-900">{v.displayValue}</p>
            <SourceRefLine reference={v.reference} />
          </div>
        ))}
      </div>

      {showRanking && (
        <p className="text-[10px] text-slate-500">Sources are listed from most to least authoritative. MyCA has not chosen a value for you; the decision stays with you.</p>
      )}

      {complianceLabels && complianceLabels.length > 0 && (
        <p className="text-[11px] text-slate-500">Affects: <span className="font-medium text-slate-700">{complianceLabels.join(' · ')}</span></p>
      )}

      {d.status !== 'MATCHED' && (
        <div className="p-2.5 rounded-lg bg-indigo-50/60 border border-indigo-100 flex items-start gap-2 text-indigo-950">
          <Lightbulb size={13} className="text-indigo-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed"><strong className="text-indigo-900">Suggested next action: </strong>{d.suggestedAction}</p>
        </div>
      )}

      {d.resolution && (
        <div className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
          <p className="font-semibold text-slate-800">{RESOLUTION_KIND_LABEL[d.resolution.kind]}{d.resolution.acceptedSourceLabel ? ` — accepted: ${d.resolution.acceptedSourceLabel}` : ''}</p>
          <p className="text-slate-600 leading-relaxed">“{d.resolution.note}”</p>
          <p className="text-[10px] text-slate-400">
            Recorded by {d.resolution.resolvedBy} on {new Date(d.resolution.resolvedAt).toLocaleDateString('en-IN')}. The conflicting values above are unchanged — MyCA did not edit any record.
          </p>
        </div>
      )}

      {open && d.status !== 'MATCHED' && onResolve && (
        <div className="flex justify-end">
          <button
            type="button"
            disabled={!canResolve}
            title={canResolve ? undefined : `Not available for your role (${roleLabel}).`}
            onClick={() => onResolve(d)}
            className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold shadow-2xs disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Record my decision</span>
            <ArrowRight size={12} />
          </button>
        </div>
      )}
      {d.resolution && onReopen && (
        <div className="flex justify-end">
          <button type="button" disabled={!canResolve} onClick={() => onReopen(d)} className="disabled:opacity-40 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800">
            <RotateCcw size={11} /> Reopen
          </button>
        </div>
      )}
    </div>
  );
};
