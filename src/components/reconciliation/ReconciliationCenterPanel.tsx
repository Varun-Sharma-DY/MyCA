import React from 'react';
import { Scale } from 'lucide-react';
import { DiscrepancyList } from './DiscrepancyList';
import { summarizeDiscrepancies } from '../../services/reconciliationService';
import type { RecordExecutionData } from '../../hooks/useRecordExecutionData';

/**
 * Item-level Reconciliation Center: every discrepancy across bank, sales, purchase,
 * invoices, accounting software, GST, TDS, payroll and user-entered data, each with the
 * conflicting values, their sources, and a suggested next action. Decisions are explicit.
 */
export const ReconciliationCenterPanel: React.FC<{ exec: RecordExecutionData }> = ({ exec }) => {
  const summary = summarizeDiscrepancies(exec.discrepancies);
  return (
    <section className="space-y-3" aria-label="Reconciliation Center" id="reconciliation-center">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0"><Scale size={18} /></div>
        <div className="min-w-0">
          <h3 className="font-bold text-slate-900 text-sm">Reconciliation Center — item by item</h3>
          <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
            {summary.open === 0 ? 'Every discrepancy has a decision recorded.' : `${summary.open} item${summary.open === 1 ? '' : 's'} need${summary.open === 1 ? 's' : ''} a decision from you (${summary.openBlocking} that could affect a filing).`}{' '}
            MyCA never resolves a conflict on its own — you record what you decided and why.
          </p>
        </div>
      </div>

      <DiscrepancyList
        discrepancies={exec.discrepancies}
        onResolve={exec.resolveDiscrepancy}
        onReopen={exec.reopenDiscrepancy}
        complianceLabelsFor={exec.complianceLabelsFor}
      />
    </section>
  );
};
