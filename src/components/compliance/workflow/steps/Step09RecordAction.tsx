import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ComplianceItem } from '../../../../types';
import { RoleLimitNote } from '../RoleLimitNote';
import { Button } from '../../../ui/Button';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';
import type { UseComplianceWorkflowResult } from '../../../../hooks/useComplianceWorkflow';
import { INPUT, TEXTAREA } from '../../../ui/fieldStyles';
import { Collapse } from '../../../ui/Collapse';
import { useNudge } from '../../../ui/useNudge';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  workflow: UseComplianceWorkflowResult;
}

export const Step09RecordAction: React.FC<Props> = ({ item, data, workflow: w }) => {
  // The error slides in the first time; if the same problem stops the next
  // attempt too, it gives a small shake so the press visibly registered.
  const [attempt, setAttempt] = useState(0);
  const errorRef = useNudge<HTMLDivElement>(w.formError ? attempt : 0);
  return (
  <form onSubmit={e => { setAttempt(a => a + 1); w.handleContinueToEvidence(e); }} className="space-y-4">
    <RoleLimitNote permission="compliance.record_completion" action="record a completion" />
    <div>
      <h3 className="text-sm font-bold text-slate-900">9. Record that you completed the action</h3>
      <p className="text-xs text-slate-600 mt-0.5">
        Enter what you did and the reference you received. This is <strong>your</strong> record — MyCA cannot verify it against any authority.
      </p>
    </div>

    {data.completion && (
      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
        <CheckCircle2 size={14} className="text-emerald-600 shrink-0 mt-0.5" />
        <span>You already recorded this as completed on {data.completion.completedOn} (reference {data.completion.referenceNumber}). Saving again replaces that record.</span>
      </div>
    )}

    <Collapse open={!!w.formError}>
      <div ref={errorRef} role="alert" className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">{w.formError}</div>
    </Collapse>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div>
        <label htmlFor="wf-date" className="block font-semibold text-slate-700 mb-1">Date you completed it <span className="text-rose-500">*</span></label>
        <input id="wf-date" type="date" value={w.filingDate} onChange={e => w.setFilingDate(e.target.value)} className={`${INPUT} w-full`} />
      </div>
      <div>
        <label htmlFor="wf-ack" className="block font-semibold text-slate-700 mb-1">Acknowledgement / ARN / BSR reference <span className="text-rose-500">*</span></label>
        <input id="wf-ack" type="text" placeholder="e.g. AA2705250012984 or BSR 0210048" value={w.acknowledgementNumber} onChange={e => w.setAcknowledgementNumber(e.target.value)} className={`${INPUT} w-full font-mono`} />
      </div>
      <div>
        <label htmlFor="wf-challan" className="block font-semibold text-slate-700 mb-1">Challan number (if applicable)</label>
        <input id="wf-challan" type="text" placeholder="e.g. CIN / TRRN / PMT-06 Ref" value={w.challanNumber} onChange={e => w.setChallanNumber(e.target.value)} className={`${INPUT} w-full font-mono`} />
      </div>
      <div>
        <label htmlFor="wf-amount" className="block font-semibold text-slate-700 mb-1">Tax / challan paid amount (₹)</label>
        <input id="wf-amount" type="number" placeholder="e.g. 142850" value={w.challanAmount} onChange={e => w.setChallanAmount(e.target.value)} className={`${INPUT} w-full`} />
      </div>
    </div>

    <div className="text-xs">
      <label htmlFor="wf-notes" className="block font-semibold text-slate-700 mb-1">Notes (optional)</label>
      <textarea id="wf-notes" rows={2} value={w.notes} onChange={e => w.setNotes(e.target.value)} placeholder="e.g. Paid via HDFC net banking; ITC matched to GSTR-2B" className={`${TEXTAREA} w-full`} />
    </div>

    <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-indigo-50/60 p-3.5 text-xs text-slate-800 ring-1 ring-indigo-200 has-[:checked]:bg-indigo-50 has-[:checked]:ring-indigo-400">
      <input type="checkbox" checked={w.attested} onChange={e => w.setAttested(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600" />
      <span className="leading-relaxed">I completed <strong>{item.code}</strong> myself, outside MyCA. I understand MyCA did not submit or file anything for me.</span>
    </label>

    <div className="flex justify-end">
      <Button type="submit" variant="primary" trailingIcon={<ArrowRight size={15} aria-hidden="true" />}>
        Continue to evidence
      </Button>
    </div>
  </form>
  );
};
