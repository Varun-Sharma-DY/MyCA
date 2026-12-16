import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ComplianceItem } from '../../../../types';
import { RoleLimitNote } from '../RoleLimitNote';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';
import type { UseComplianceWorkflowResult } from '../../../../hooks/useComplianceWorkflow';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  workflow: UseComplianceWorkflowResult;
}

export const Step09RecordAction: React.FC<Props> = ({ item, data, workflow: w }) => (
  <form onSubmit={w.handleContinueToEvidence} className="space-y-4 animate-in fade-in duration-150">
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

    {w.formError && <div role="alert" className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">{w.formError}</div>}

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      <div>
        <label htmlFor="wf-date" className="block font-semibold text-slate-700 mb-1">Date you completed it <span className="text-rose-500">*</span></label>
        <input id="wf-date" type="date" value={w.filingDate} onChange={e => w.setFilingDate(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
      </div>
      <div>
        <label htmlFor="wf-ack" className="block font-semibold text-slate-700 mb-1">Acknowledgement / ARN / BSR reference <span className="text-rose-500">*</span></label>
        <input id="wf-ack" type="text" placeholder="e.g. AA2705250012984 or BSR 0210048" value={w.acknowledgementNumber} onChange={e => w.setAcknowledgementNumber(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-mono" />
      </div>
      <div>
        <label htmlFor="wf-challan" className="block font-semibold text-slate-700 mb-1">Challan number (if applicable)</label>
        <input id="wf-challan" type="text" placeholder="e.g. CIN / TRRN / PMT-06 Ref" value={w.challanNumber} onChange={e => w.setChallanNumber(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white font-mono" />
      </div>
      <div>
        <label htmlFor="wf-amount" className="block font-semibold text-slate-700 mb-1">Tax / challan paid amount (₹)</label>
        <input id="wf-amount" type="number" placeholder="e.g. 142850" value={w.challanAmount} onChange={e => w.setChallanAmount(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
      </div>
    </div>

    <div className="text-xs">
      <label htmlFor="wf-notes" className="block font-semibold text-slate-700 mb-1">Notes (optional)</label>
      <textarea id="wf-notes" rows={2} value={w.notes} onChange={e => w.setNotes(e.target.value)} placeholder="e.g. Paid via HDFC net banking; ITC matched to GSTR-2B" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white" />
    </div>

    <label className="flex items-start gap-2.5 p-3 rounded-lg border border-indigo-200 bg-indigo-50/40 text-xs text-slate-800 cursor-pointer">
      <input type="checkbox" checked={w.attested} onChange={e => w.setAttested(e.target.checked)} className="mt-0.5 rounded border-slate-300 text-indigo-600" />
      <span className="leading-relaxed">I completed <strong>{item.code}</strong> myself, outside MyCA. I understand MyCA did not submit or file anything for me.</span>
    </label>

    <div className="flex justify-end">
      <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs">
        <span>Continue to evidence</span><ArrowRight size={13} />
      </button>
    </div>
  </form>
);
