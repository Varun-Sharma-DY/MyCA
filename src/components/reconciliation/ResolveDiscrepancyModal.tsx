import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { AlertTriangle } from 'lucide-react';
import { DiscrepancyResolutionKind, ReconciliationDiscrepancy } from '../../types';
import { RESOLUTION_KIND_LABEL } from '../../services/reconciliationService';

interface ResolveDiscrepancyModalProps {
  discrepancy: ReconciliationDiscrepancy | null;
  onClose: () => void;
  onSubmit: (d: ReconciliationDiscrepancy, input: { kind: DiscrepancyResolutionKind; note: string; acceptedSourceLabel?: string }) => Promise<void>;
}

const OPTIONS: { kind: DiscrepancyResolutionKind; help: string }[] = [
  { kind: 'ACCEPT_SOURCE', help: 'You have checked, and one of the sources is the correct one.' },
  { kind: 'CORRECTED_AT_SOURCE', help: 'You fixed the underlying record (e.g. in Tally / Zoho / the register) outside MyCA.' },
  { kind: 'EXPLAINED', help: 'The difference is real and explainable, e.g. an advance or timing difference. Values stay as they are.' },
  { kind: 'ESCALATED', help: 'You are handing this to a professional to decide.' },
  { kind: 'DEFERRED', help: 'You are postponing this. It stays a known open item in your audit trail.' }
];

/**
 * Explicit, recorded user decision. A note is mandatory and MyCA never picks a side.
 */
export const ResolveDiscrepancyModal: React.FC<ResolveDiscrepancyModalProps> = ({ discrepancy, onClose, onSubmit }) => {
  const [kind, setKind] = useState<DiscrepancyResolutionKind>('EXPLAINED');
  const [accepted, setAccepted] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (discrepancy) { setKind('EXPLAINED'); setAccepted(discrepancy.values[0]?.sourceLabel ?? ''); setNote(''); setError(null); }
  }, [discrepancy?.id]);

  if (!discrepancy) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await onSubmit(discrepancy, { kind, note, acceptedSourceLabel: kind === 'ACCEPT_SOURCE' ? accepted : undefined });
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Could not record your decision.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose} title="Record your decision" description={discrepancy.title} maxWidth="lg" id="resolve-discrepancy-modal">
      <form onSubmit={submit} className="space-y-4 text-xs">
        <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
          <AlertTriangle size={14} className="text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">MyCA will not resolve this for you. Your decision and note are recorded in the audit trail; the conflicting values stay visible and no record is changed.</p>
        </div>

        <fieldset className="space-y-1.5">
          <legend className="font-bold text-slate-800 mb-1">What have you decided?</legend>
          {OPTIONS.map(o => (
            <label key={o.kind} className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer ${kind === o.kind ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-200 hover:border-slate-300'}`}>
              <input type="radio" name="resolution-kind" checked={kind === o.kind} onChange={() => setKind(o.kind)} className="mt-0.5 text-indigo-600" />
              <span>
                <span className="font-semibold text-slate-900 block">{RESOLUTION_KIND_LABEL[o.kind]}</span>
                <span className="text-slate-500">{o.help}</span>
              </span>
            </label>
          ))}
        </fieldset>

        {kind === 'ACCEPT_SOURCE' && (
          <div>
            <label className="block font-semibold text-slate-700 mb-1" htmlFor="accepted-source">Which source is correct?</label>
            <select id="accepted-source" value={accepted} onChange={e => setAccepted(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white">
              {discrepancy.values.map(v => <option key={v.sourceLabel} value={v.sourceLabel}>{v.sourceLabel} — {v.displayValue}</option>)}
            </select>
          </div>
        )}

        <div>
          <label className="block font-semibold text-slate-700 mb-1" htmlFor="resolution-note">Your note <span className="text-rose-500">*</span></label>
          <textarea
            id="resolution-note"
            rows={3}
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="e.g. The ₹45,000 is an advance from Acme Ltd; receipt voucher RV-118 raised on 19 April."
            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
          />
        </div>

        {error && <div role="alert" className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 font-medium">{error}</div>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-1.5 rounded-lg font-semibold text-slate-600 hover:bg-slate-100">Cancel</button>
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold">
            {saving ? 'Recording…' : 'Record decision'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
