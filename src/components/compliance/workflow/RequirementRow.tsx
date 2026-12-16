import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, CircleDashed, FileWarning, HelpCircle, MinusCircle } from 'lucide-react';
import { RequirementCheck, RequirementStatus } from '../../../types';
import { ProvenancedValueView } from '../../common/ProvenanceBadge';
import type { WorkflowData } from '../../../hooks/useWorkflowData';

const STATUS_META: Record<RequirementStatus, { label: string; className: string; icon: React.ElementType }> = {
  AVAILABLE: { label: 'Available', className: 'text-emerald-700', icon: CheckCircle2 },
  NEEDS_CONFIRMATION: { label: 'Needs your confirmation', className: 'text-amber-700', icon: HelpCircle },
  MISSING: { label: 'Missing', className: 'text-rose-700', icon: MinusCircle },
  CONFLICTING: { label: 'Conflicting', className: 'text-rose-700', icon: AlertTriangle },
  INCOMPLETE: { label: 'Incomplete', className: 'text-amber-700', icon: FileWarning }
};

interface RequirementRowProps {
  check: RequirementCheck;
  data: WorkflowData;
  /** "edit" adds confirm / correct / supply actions (step 7). "view" is read-only (steps 3–4). */
  mode: 'view' | 'edit';
  onNavigate?: (tab: 'business' | 'documents' | 'integrations') => void;
  onOpenUpload?: () => void;
}

export const RequirementRow: React.FC<RequirementRowProps> = ({ check, data, mode, onNavigate, onOpenUpload }) => {
  const { definition: d, status, value } = check;
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  const [text, setText] = useState('');
  const [correcting, setCorrecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (fn: () => Promise<void> | void) => {
    setError(null);
    try { await fn(); } catch (e: any) { setError(e?.message || 'Something went wrong.'); }
  };

  const isFieldBacked = !!check.fieldId;
  const isInferred = value?.source === 'INFERRED';
  const canSupply = mode === 'edit' && d.kind === 'INFORMATION' && (status === 'MISSING' || (status === 'NEEDS_CONFIRMATION' && (isInferred || correcting)));

  return (
    <li className="p-3 rounded-lg border border-slate-200 bg-white space-y-2" data-requirement-id={d.id}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900 leading-snug">
            {d.label}{d.critical && <span className="ml-1 text-[9px] font-mono uppercase text-rose-500 align-middle">key</span>}
          </p>
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold mt-0.5 ${meta.className}`}>
            <Icon size={12} aria-hidden="true" /> {meta.label}
          </span>
        </div>
        <span className="text-[9px] font-mono uppercase text-slate-400 shrink-0">{d.kind === 'DOCUMENT' ? 'Record' : 'Information'}</span>
      </div>

      {value ? <ProvenancedValueView value={value} /> : <p className="text-[11px] text-slate-400 italic">{check.note ?? 'Not available yet.'}</p>}
      {value && check.note && <p className="text-[11px] text-slate-500">{check.note}</p>}

      {check.conflictIds.length > 0 && (
        <p className="text-[11px] text-rose-700 font-medium">Involved in {check.conflictIds.length} unresolved discrepanc{check.conflictIds.length === 1 ? 'y' : 'ies'} — see step 6.</p>
      )}

      {mode === 'edit' && (
        <div className="space-y-2">
          {status === 'NEEDS_CONFIRMATION' && isFieldBacked && !correcting && (
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => run(() => data.confirmField(check.fieldId!))} className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]">Confirm — this is correct</button>
              <button type="button" onClick={() => { setCorrecting(true); setText(''); }} className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-[11px] text-slate-700">Correct the value</button>
              <button type="button" onClick={() => run(() => data.rejectField(check.fieldId!))} className="px-2.5 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 font-semibold text-[11px] text-rose-700">It’s wrong — don’t use it</button>
            </div>
          )}

          {status === 'NEEDS_CONFIRMATION' && isInferred && !correcting && (
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => data.confirmRequirement(d.id)} className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]">Yes, that’s right</button>
              <button type="button" onClick={() => { setCorrecting(true); setText(''); }} className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-[11px] text-slate-700">No — I’ll enter it</button>
            </div>
          )}

          {status === 'NEEDS_CONFIRMATION' && d.kind === 'DOCUMENT' && onNavigate && (
            <button type="button" onClick={() => onNavigate('documents')} className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2">Open in Business Records to confirm its accuracy</button>
          )}

          {(canSupply || (correcting && isFieldBacked)) && (
            <div className="flex flex-col sm:flex-row gap-1.5">
              <input
                aria-label={`Enter ${d.label}`}
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder={correcting && isFieldBacked ? 'Corrected value' : 'Enter value'}
                className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
              />
              <button
                type="button"
                onClick={() => run(async () => {
                  if (!text.trim()) throw new Error('Enter a value first.');
                  if (correcting && isFieldBacked) await data.correctField(check.fieldId!, text);
                  else data.setUserValue(d.id, text.trim());
                  setCorrecting(false); setText('');
                })}
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 px-3 py-1.5 rounded-lg font-bold text-[11px]"
              >
                Save
              </button>
              {correcting && <button type="button" onClick={() => setCorrecting(false)} className="px-2 py-1.5 text-[11px] font-semibold text-slate-500 hover:text-slate-800">Cancel</button>}
            </div>
          )}

          {status === 'MISSING' && d.kind === 'DOCUMENT' && (
            <div className="flex flex-wrap gap-1.5">
              {onOpenUpload && <button type="button" onClick={onOpenUpload} className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 px-2.5 py-1 rounded-lg font-bold text-[11px]">Upload this record</button>}
              {onNavigate && <button type="button" onClick={() => onNavigate('documents')} className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-[11px] text-slate-700">Open Business Records</button>}
            </div>
          )}

          {status === 'MISSING' && d.profileField && onNavigate && (
            <button type="button" onClick={() => onNavigate('business')} className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2">Add it in your Business Profile</button>
          )}

          {value?.source === 'USER_SUPPLIED' && (
            <button type="button" onClick={() => data.setUserValue(d.id, '')} className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"><CircleDashed size={11} /> Remove what I entered</button>
          )}
          {error && <p role="alert" className="text-[11px] text-rose-700 font-medium">{error}</p>}
        </div>
      )}
    </li>
  );
};
