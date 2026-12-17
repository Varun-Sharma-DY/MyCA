import React, { useMemo, useState } from 'react';
import { DiscrepancyResolutionKind, ReconciliationDiscrepancy, ReconciliationItemStatus, RECONCILIATION_STATUS_LABEL, isOpenDiscrepancy } from '../../types';
import { DiscrepancyCard } from './DiscrepancyCard';
import { ResolveDiscrepancyModal } from './ResolveDiscrepancyModal';
import { summarizeDiscrepancies } from '../../services/reconciliationService';
import { ScrollArea } from '../ui/ScrollArea';

interface DiscrepancyListProps {
  discrepancies: ReconciliationDiscrepancy[];
  onResolve: (d: ReconciliationDiscrepancy, input: { kind: DiscrepancyResolutionKind; note: string; acceptedSourceLabel?: string }) => Promise<void>;
  onReopen?: (d: ReconciliationDiscrepancy) => Promise<void> | void;
  /** Filter chips are shown for the full Reconciliation Center; hidden inside a workflow. */
  showFilters?: boolean;
  complianceLabelsFor?: (d: ReconciliationDiscrepancy) => string[];
  emptyMessage?: string;
}

type Filter = 'OPEN' | 'ALL' | 'RESOLVED' | ReconciliationItemStatus;

/** Reusable discrepancy list + status filters + resolve flow. Used in the Reconciliation Center and inside workflows. */
export const DiscrepancyList: React.FC<DiscrepancyListProps> = ({ discrepancies, onResolve, onReopen, showFilters = true, complianceLabelsFor, emptyMessage }) => {
  const [filter, setFilter] = useState<Filter>('OPEN');
  const [resolving, setResolving] = useState<ReconciliationDiscrepancy | null>(null);
  const summary = useMemo(() => summarizeDiscrepancies(discrepancies), [discrepancies]);

  const shown = useMemo(() => {
    if (!showFilters) return discrepancies;
    switch (filter) {
      case 'ALL': return discrepancies;
      case 'OPEN': return discrepancies.filter(isOpenDiscrepancy);
      case 'RESOLVED': return discrepancies.filter(d => d.resolution && d.status !== 'MATCHED');
      default: return discrepancies.filter(d => d.status === filter);
    }
  }, [discrepancies, filter, showFilters]);

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: 'OPEN', label: 'Needs a decision', count: summary.open },
    { id: 'ALL', label: 'All', count: summary.total },
    ...(['MATCHED', 'PARTIALLY_MATCHED', 'MISSING', 'DUPLICATE', 'CONFLICT', 'NEEDS_REVIEW'] as ReconciliationItemStatus[]).map(s => ({
      id: s as Filter, label: RECONCILIATION_STATUS_LABEL[s], count: summary.byStatus[s]
    })),
    { id: 'RESOLVED', label: 'Resolved by you', count: summary.resolved }
  ];

  return (
    <div className="space-y-3">
      {showFilters && (
        <ScrollArea className="flex items-center gap-1.5 pb-1" role="tablist" aria-label="Filter discrepancies">
          {chips.map(c => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${filter === c.id ? 'bg-slate-900 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
            >
              <span>{c.label}</span>
              <span className={`text-[10px] font-mono px-1.5 rounded-full ${filter === c.id ? 'bg-slate-700 text-slate-100' : 'bg-slate-200 text-slate-600'}`}>{c.count}</span>
            </button>
          ))}
        </ScrollArea>
      )}

      {shown.length === 0 ? (
        <div className="p-6 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 text-center text-xs text-slate-500">
          {emptyMessage ?? 'Nothing here. No discrepancies match this view.'}
        </div>
      ) : (
        shown.map(d => (
          <DiscrepancyCard
            key={d.id}
            discrepancy={d}
            onResolve={setResolving}
            onReopen={onReopen ? x => onReopen(x) : undefined}
            complianceLabels={complianceLabelsFor?.(d)}
          />
        ))
      )}

      <ResolveDiscrepancyModal discrepancy={resolving} onClose={() => setResolving(null)} onSubmit={onResolve} />
    </div>
  );
};
