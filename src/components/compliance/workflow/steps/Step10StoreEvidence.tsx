import React from 'react';
import { CheckCircle2, Link2, ShieldCheck } from 'lucide-react';
import { ComplianceItem, WorkflowCompletionRecord } from '../../../../types';
import { RoleLimitNote, useCan } from '../RoleLimitNote';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';
import type { UseComplianceWorkflowResult } from '../../../../hooks/useComplianceWorkflow';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  workflow: UseComplianceWorkflowResult;
}

const Summary: React.FC<{ c: Pick<WorkflowCompletionRecord, 'completedOn' | 'referenceNumber' | 'challanNumber' | 'amountPaid' | 'periodLabel' | 'notes'> }> = ({ c }) => (
  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
    {[
      ['Completed on', c.completedOn],
      ['Relevant period', c.periodLabel ?? 'Not fixed for this obligation'],
      ['Reference', c.referenceNumber],
      ...(c.challanNumber ? [['Challan', c.challanNumber]] : []),
      ...(c.amountPaid !== undefined ? [['Amount paid', `₹${c.amountPaid.toLocaleString('en-IN')}`]] : []),
      ...(c.notes ? [['Notes', c.notes]] : [])
    ].map(([k, v]) => (
      <div key={k} className="p-2 rounded-lg bg-white border border-slate-200">
        <dt className="text-[10px] text-slate-500 uppercase">{k}</dt>
        <dd className="font-semibold text-slate-900 break-words">{v}</dd>
      </div>
    ))}
  </dl>
);

export const Step10StoreEvidence: React.FC<Props> = ({ item, data, workflow: w }) => {
  const canRecord = useCan('compliance.record_completion');
  const saved = w.savedCompletion;
  const evidenceIds = data.draft?.evidenceRecordIds ?? [];
  const matchedIds = data.matchedRecords.map(r => r.id);
  const others = data.records.filter(r => r.isCurrentVersion && !matchedIds.includes(r.id));

  if (saved) {
    return (
      <div className="space-y-4 animate-in fade-in duration-150" data-testid="completion-saved">
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-950">
            <p className="font-bold text-sm">Your completion record is stored</p>
            <p className="mt-0.5 leading-relaxed">{saved.userAttestation}</p>
          </div>
        </div>
        <Summary c={saved} />
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1.5">Evidence linked ({saved.evidence.length})</span>
          {saved.evidence.length === 0 ? <p className="text-xs text-slate-500">No records were linked.</p> : (
            <ul className="space-y-1">{saved.evidence.map(e => <li key={e.recordId} className="text-xs font-mono text-slate-700 flex items-center gap-1.5"><Link2 size={11} className="text-slate-400" /> {e.recordName}</li>)}</ul>
          )}
          <p className="text-[10px] text-slate-400 mt-1.5">These records are linked, not copied — they stay in Business Records and remain usable by other compliances. The action is logged in your audit trail.</p>
        </div>
        <div className="flex justify-end"><button type="button" onClick={w.onClose} className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs">Close</button></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div>
        <h3 className="text-sm font-bold text-slate-900">10. Store the completion and its evidence</h3>
        <p className="text-xs text-slate-600 mt-0.5">Choose the records that support what you did. They are linked to this compliance — not duplicated.</p>
      </div>

      {w.formError && <div role="alert" className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">{w.formError}</div>}

      <Summary c={{ completedOn: w.filingDate, referenceNumber: w.acknowledgementNumber || '—', challanNumber: w.challanNumber || undefined, amountPaid: w.challanAmount ? parseFloat(w.challanAmount) : undefined, periodLabel: item.relevantPeriod?.label, notes: w.notes || undefined }} />

      <section className="space-y-2" aria-label="Evidence">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Records for this compliance ({data.matchedRecords.length})</span>
          {data.matchedRecords.length > 0 && <button type="button" onClick={() => data.setEvidenceRecords(Array.from(new Set([...evidenceIds, ...matchedIds])))} className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">Select all</button>}
        </div>
        {data.matchedRecords.length === 0 && <p className="text-xs text-slate-500 p-3 rounded-lg border border-dashed border-slate-300">No matching records are stored. You can still save the completion, or link another record below.</p>}
        <ul className="space-y-1.5">
          {[...data.matchedRecords, ...others].map((r, idx) => (
            <React.Fragment key={r.id}>
              {idx === data.matchedRecords.length && others.length > 0 && <li className="text-[11px] font-bold text-slate-500 uppercase tracking-wide pt-2">Other records you could link</li>}
              <li>
                <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-white text-xs cursor-pointer hover:border-slate-300">
                  <input type="checkbox" checked={evidenceIds.includes(r.id)} onChange={() => data.toggleEvidence(r.id)} className="mt-0.5 rounded border-slate-300 text-indigo-600" />
                  <span className="min-w-0"><span className="font-semibold text-slate-900 break-all block">{r.name}</span><span className="text-slate-500">{r.category.replace(/_/g, ' ')} · {r.period.label}</span></span>
                </label>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </section>

      <p className="flex items-start gap-1.5 text-[11px] text-slate-500 leading-relaxed">
        <ShieldCheck size={12} className="shrink-0 mt-0.5 text-slate-400" />
        <span>Saving records your statement that you completed this. It marks the obligation completed in MyCA; it does not tell any authority anything.</span>
      </p>

      <RoleLimitNote permission="compliance.record_completion" action="record a completion" />
      <div className="flex justify-end">
        <button type="button" disabled={w.isSubmitting || !canRecord} onClick={w.handleSaveCompletion} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs shadow-xs">
          <CheckCircle2 size={14} /><span>{w.isSubmitting ? 'Saving…' : 'Save my completion record'}</span>
        </button>
      </div>
    </div>
  );
};
