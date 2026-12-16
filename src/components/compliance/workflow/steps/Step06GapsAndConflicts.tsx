import React from 'react';
import { AlertTriangle, CheckCircle2, ScanSearch } from 'lucide-react';
import { ComplianceItem, WorkflowGap, WorkflowReadiness } from '../../../../types';
import { DiscrepancyList } from '../../../reconciliation/DiscrepancyList';
import { ProfessionalAssistancePanel } from '../ProfessionalAssistance';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  onNavigate?: (tab: 'business' | 'documents' | 'integrations') => void;
  onOpenAssistance: () => void;
}

const READINESS: Record<WorkflowReadiness, { title: string; className: string; icon: React.ElementType }> = {
  BLOCKED: { title: 'Not ready — items below need resolving first', className: 'border-rose-200 bg-rose-50/60 text-rose-900', icon: AlertTriangle },
  NEEDS_ATTENTION: { title: 'Needs attention — please review the items below', className: 'border-amber-200 bg-amber-50/60 text-amber-900', icon: AlertTriangle },
  READY_FOR_REVIEW: { title: 'Nothing blocking found — ready for your review', className: 'border-emerald-200 bg-emerald-50/60 text-emerald-900', icon: CheckCircle2 }
};

const KIND_LABEL: Record<WorkflowGap['kind'], string> = {
  MISSING_INFORMATION: 'Missing information',
  MISSING_RECORD: 'Missing record',
  UNCONFIRMED_INFORMATION: 'Needs confirmation',
  CONFLICT: 'Conflict',
  INCOMPLETE_RECORD: 'Incomplete',
  PROFILE_GAP: 'Profile gap'
};

export const Step06GapsAndConflicts: React.FC<Props> = ({ item, data, onNavigate, onOpenAssistance }) => {
  const ev = data.evaluation;
  if (!ev) return <p className="text-xs text-slate-400">Checking your records…</p>;

  const meta = READINESS[ev.readiness];
  const Icon = meta.icon;
  const nonConflictGaps = ev.gaps.filter(g => g.kind !== 'CONFLICT');
  const discrepancies = data.relatedDiscrepancies.filter(d => d.status !== 'MATCHED');
  const matched = data.relatedDiscrepancies.length - discrepancies.length;
  const blocking = ev.gaps.filter(g => g.severity === 'BLOCKING').length;

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0"><ScanSearch size={18} /></div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">6. Missing, conflicting or incomplete information</h3>
          <p className="text-xs text-slate-600 mt-1">MyCA lists every gap it can see. It never resolves a conflict for you.</p>
        </div>
      </div>

      <div className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${meta.className}`} role="status">
        <Icon size={15} className="shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">{meta.title}</p>
          <p className="mt-0.5 opacity-90">{ev.gaps.length} item(s) found{blocking ? `, ${blocking} blocking` : ''}{matched ? ` · ${matched} cross-check(s) matched cleanly` : ''}. This is not a statement that the filing is correct or complete.</p>
        </div>
      </div>

      {data.assessment && <ProfessionalAssistancePanel assessment={data.assessment} request={data.escalationRequest} onOpen={onOpenAssistance} />}

      {nonConflictGaps.length > 0 && (
        <section className="space-y-2" aria-label="Gaps">
          <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Missing, unconfirmed and incomplete ({nonConflictGaps.length})</h4>
          <ul className="space-y-2">
            {nonConflictGaps.map(g => (
              <li key={g.id} className={`p-3 rounded-lg border text-xs space-y-1 ${g.severity === 'BLOCKING' ? 'border-rose-200 bg-rose-50/30' : 'border-amber-200 bg-amber-50/30'}`}>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${g.severity === 'BLOCKING' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>{g.severity === 'BLOCKING' ? 'Blocking' : 'Review'}</span>
                  <span className="text-[10px] font-semibold text-slate-500 uppercase">{KIND_LABEL[g.kind]}</span>
                </div>
                <p className="font-bold text-slate-900">{g.title}</p>
                <p className="text-slate-600 leading-relaxed">{g.detail}</p>
                <p className="text-slate-500">→ {g.resolveHint}</p>
                {g.resolveTab && onNavigate && (
                  <button type="button" onClick={() => onNavigate(g.resolveTab!)} className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2">
                    Go to {g.resolveTab === 'business' ? 'Business Profile' : g.resolveTab === 'documents' ? 'Business Records' : 'Accounting Software'}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-2" aria-label="Discrepancies">
        <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Conflicts between your sources ({discrepancies.length})</h4>
        <DiscrepancyList
          discrepancies={discrepancies}
          showFilters={false}
          onResolve={data.resolveDiscrepancy}
          emptyMessage="No discrepancies involve this compliance."
        />
      </section>
    </div>
  );
};
