import React, { useEffect, useState } from 'react';
import { ClipboardCopy, Download, LifeBuoy, ShieldCheck, UserCheck } from 'lucide-react';
import { Modal } from '../../common/Modal';
import { ComplianceItem, EscalationAssessment, EscalationRequest } from '../../../types';
import { ESCALATION_TRIGGER_LABEL } from '../../../services/escalationService';
import type { WorkflowData } from '../../../hooks/useWorkflowData';
import { usePermissions } from '../../../context/PermissionContext';

/**
 * Inline prompt. Most compliances need no professional, so the NOT_NEEDED
 * state is deliberately quiet — a professional review is offered as optional.
 */
export const ProfessionalAssistancePanel: React.FC<{
  assessment: EscalationAssessment;
  request?: EscalationRequest;
  onOpen: () => void;
}> = ({ assessment, request, onOpen }) => {
  if (assessment.level === 'NOT_NEEDED') {
    return (
      <p className="text-[11px] text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
        <ShieldCheck size={12} className="text-emerald-600" />
        <span>Based on what MyCA can see, this does not need a professional.</span>
        <button type="button" onClick={onOpen} className="font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2">
          Ask a professional to review it anyway
        </button>
      </p>
    );
  }

  const required = assessment.level === 'REQUIRED';
  return (
    <div className={`p-3.5 rounded-xl border text-xs ${required ? 'border-purple-300 bg-purple-50/70' : 'border-amber-200 bg-amber-50/60'}`} data-testid="professional-assistance-panel">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <LifeBuoy size={15} className={required ? 'text-purple-600' : 'text-amber-600'} />
            <span>{required ? 'Professional assistance is recommended for this' : 'A professional’s view could help here'}</span>
          </div>
          <ul className="space-y-1">
            {assessment.reasons.map((r, i) => (
              <li key={i} className="text-slate-700 leading-snug">
                <span className="font-semibold text-slate-900">{ESCALATION_TRIGGER_LABEL[r.trigger]}: </span>{r.detail}
              </li>
            ))}
          </ul>
          {request && (
            <p className="text-[11px] font-semibold text-slate-600">
              {request.status === 'SHARED_BY_USER' ? `You marked this as shared${request.professionalName ? ` with ${request.professionalName}` : ''}.` : 'A handoff package is prepared. Nothing has been sent.'}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onOpen}
          className={`shrink-0 inline-flex h-9 items-center justify-center gap-1.5 px-3.5 rounded-xl font-bold ring-1 ring-inset transition-colors ${required ? 'bg-violet-100 text-violet-900 ring-violet-300 hover:bg-violet-200' : 'bg-white/90 text-amber-900 ring-amber-300 hover:bg-amber-100'}`}
        >
          <LifeBuoy size={13} />
          <span>Get Professional Assistance</span>
        </button>
      </div>
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ComplianceItem;
  data: WorkflowData;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1.5">{title}</span>
    {children}
  </div>
);

export const ProfessionalAssistanceModal: React.FC<ModalProps> = ({ isOpen, onClose, item, data }) => {
  const { assessment, escalationRequest: request, business } = data;
  const assigned = business?.members.find(m => m.role === 'EXTERNAL_CA');
  const [note, setNote] = useState('');
  const [proName, setProName] = useState(assigned?.fullName ?? '');
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (isOpen) { setCopied(false); setNote(request?.userNote ?? ''); setProName(request?.professionalName ?? assigned?.fullName ?? ''); } }, [isOpen]);

  const canEscalate = usePermissions().can('compliance.escalate');
  if (!assessment) return null;
  const levelText = assessment.level === 'REQUIRED' ? 'recommended as required' : assessment.level === 'RECOMMENDED' ? 'recommended' : 'optional';

  const prepare = async () => { setBusy(true); try { await data.prepareEscalation(note); } finally { setBusy(false); } };
  const copy = async () => {
    if (!request) return;
    try { await navigator.clipboard.writeText(request.summary); setCopied(true); } catch { setCopied(false); }
  };
  const download = () => {
    if (!request) return;
    const url = URL.createObjectURL(new Blob([request.summary], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url; a.download = `professional-review-${item.code}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Get Professional Assistance" description={`${item.code} — ${item.name}`} maxWidth="2xl" id="professional-assistance-modal">
      <div className="space-y-4 text-xs">
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
          Professional help is <strong>{levelText}</strong> for this compliance. Below is why, and what you already have ready — so a professional can start straight away.
          MyCA does not send anything to anyone; you share the package yourself.
        </div>

        <Section title="Why professional assistance may be needed">
          {assessment.reasons.length === 0 ? (
            <p className="text-slate-600">No specific trigger found — you have asked for an optional review.</p>
          ) : (
            <ul className="space-y-1.5">
              {assessment.reasons.map((r, i) => (
                <li key={i} className="p-2.5 rounded-lg border border-slate-200 bg-white">
                  <span className="font-bold text-slate-900">{ESCALATION_TRIGGER_LABEL[r.trigger]} — {r.title}</span>
                  <p className="text-slate-600 mt-0.5 leading-relaxed">{r.detail}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <div className="grid md:grid-cols-2 gap-4">
          <Section title="Already available">
            <ul className="space-y-1 text-slate-700">
              {assessment.availableInformation.length ? assessment.availableInformation.map((x, i) => <li key={i}>• {x}</li>) : <li className="text-slate-400 italic">No information gathered yet.</li>}
              {assessment.availableRecords.map(r => <li key={r.id} className="font-mono text-[11px] text-slate-600">▸ {r.name}</li>)}
            </ul>
          </Section>
          <Section title="Still unresolved">
            <ul className="space-y-1 text-slate-700">
              {assessment.unresolved.length ? assessment.unresolved.map((x, i) => <li key={i}>• {x}</li>) : <li className="text-emerald-700">Nothing flagged as unresolved.</li>}
            </ul>
          </Section>
        </div>

        <Section title="Relevant compliance / procedure">
          <p className="text-slate-700"><strong>{assessment.procedure.code}</strong> — {assessment.procedure.name} · {assessment.procedure.authority}</p>
        </Section>

        <Section title="What the professional may need to review">
          <ul className="space-y-1 text-slate-700">{assessment.reviewerChecklist.map((x, i) => <li key={i}>• {x}</li>)}</ul>
        </Section>

        {assigned && (
          <p className="flex items-center gap-1.5 text-slate-600"><UserCheck size={13} className="text-indigo-600" /> Your assigned professional on this business: <strong>{assigned.fullName}</strong> ({assigned.email})</p>
        )}

        <Section title="Anything you want to add for the professional?">
          <textarea rows={2} value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. We have a call with the officer on Friday." className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </Section>

        {!request ? (
          <div className="flex justify-end">
            <button type="button" disabled={busy || !canEscalate} title={canEscalate ? undefined : 'Not available for your role.'} onClick={prepare} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold">
              {busy ? 'Preparing…' : 'Prepare handoff package'}
            </button>
          </div>
        ) : (
          <div className="space-y-3 p-3 rounded-xl border border-indigo-200 bg-indigo-50/40">
            <p className="font-bold text-indigo-950">Handoff package prepared — not sent</p>
            <pre className="max-h-48 overflow-auto p-2.5 rounded-lg bg-white border border-slate-200 text-[11px] whitespace-pre-wrap font-mono text-slate-700">{request.summary}</pre>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-slate-700">
                <ClipboardCopy size={13} /> {copied ? 'Copied' : 'Copy summary'}
              </button>
              <button type="button" onClick={download} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-slate-700">
                <Download size={13} /> Download .txt
              </button>
            </div>
            {request.status === 'PREPARED' ? (
              <div className="flex flex-col sm:flex-row sm:items-end gap-2 pt-1 border-t border-indigo-100">
                <div className="flex-1">
                  <label htmlFor="pro-name" className="block font-semibold text-slate-700 mb-1">Who did you share it with?</label>
                  <input id="pro-name" value={proName} onChange={e => setProName(e.target.value)} placeholder="Name of your CA / advisor" className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white" />
                </div>
                <button type="button" onClick={() => data.markEscalationShared(proName)} className="px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold">
                  I’ve shared this myself
                </button>
              </div>
            ) : (
              <p className="text-emerald-800 font-semibold">You marked this as shared{request.professionalName ? ` with ${request.professionalName}` : ''} on {request.sharedAt ? new Date(request.sharedAt).toLocaleDateString('en-IN') : ''}. MyCA cannot verify delivery.</p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
