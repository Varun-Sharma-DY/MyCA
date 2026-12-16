import React from 'react';
import { CheckCircle2, Link2, ShieldCheck } from 'lucide-react';
import { ComplianceItem, WorkflowCompletionRecord } from '../../../../types';
import { RoleLimitNote, useCan } from '../RoleLimitNote';
import { Button } from '../../../ui/Button';
import { motion } from 'motion/react';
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
      <div key={k} className="rounded-xl bg-white/80 p-2.5 ring-1 ring-slate-900/[0.07]">
        <dt className="text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">{k}</dt>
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
      <div className="space-y-4" data-testid="completion-saved">
        <div className="wipe-down flex items-start gap-3 rounded-2xl bg-teal-50 p-4 ring-1 ring-teal-200" role="status">
          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-500 text-white shadow-[0_8px_20px_-8px_oklch(0.66_0.13_178/0.9)]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <motion.path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.15 }} />
            </svg>
          </motion.span>
          <div className="text-xs text-teal-950">
            <p className="text-sm font-bold">Your completion record is stored</p>
            <p className="mt-0.5 leading-relaxed">{saved.userAttestation}</p>
            <p className="mt-1 text-teal-800">{item.code} now shows as completed, and the action is in your activity history.</p>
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
        <div className="flex justify-end"><Button variant="ink" onClick={w.onClose}>Close workflow</Button></div>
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
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-white/80 p-3 text-xs ring-1 ring-slate-900/[0.08] transition-[box-shadow,background-color] hover:bg-white has-[:checked]:bg-indigo-50/70 has-[:checked]:ring-indigo-300">
                  <input type="checkbox" checked={evidenceIds.includes(r.id)} onChange={() => data.toggleEvidence(r.id)} className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600" />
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
        <Button
          variant="primary"
          size="lg"
          magnetic
          onClick={w.handleSaveCompletion}
          disabled={!canRecord}
          disabledReason={canRecord ? undefined : 'Your role cannot record completions. Ask an owner or accountant.'}
          status={w.isSubmitting ? 'pending' : 'idle'}
          pendingLabel="Storing your record…"
          leadingIcon={<CheckCircle2 size={16} aria-hidden="true" />}
        >
          Save my completion record
        </Button>
      </div>
    </div>
  );
};
