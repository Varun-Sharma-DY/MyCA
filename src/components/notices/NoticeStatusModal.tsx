import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import type { NoticeStatus } from '../../types';
import { NOTICE_STATUS_LABEL, transitionRequirements } from '../../services/noticeLogic';

interface Props {
  from: NoticeStatus;
  to: NoticeStatus | null;
  onClose: () => void;
  onConfirm: (to: NoticeStatus, input: { note?: string; responseDate?: string; responseReference?: string }) => Promise<void>;
}

const inputCls = 'w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

export const NoticeStatusModal: React.FC<Props> = ({ from, to, onClose, onConfirm }) => {
  const [note, setNote] = useState('');
  const [responseDate, setResponseDate] = useState('');
  const [responseReference, setResponseReference] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setNote(''); setResponseDate(''); setResponseReference(''); setError(null); }, [to]);
  if (!to) return null;
  const req = transitionRequirements(from, to);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true); setError(null);
    try {
      await onConfirm(to, { note, responseDate: responseDate || undefined, responseReference });
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Could not change the status.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose} title={`Change status to “${NOTICE_STATUS_LABEL[to]}”`} description={`From ${NOTICE_STATUS_LABEL[from]}`} maxWidth="lg" id="notice-status-modal">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <p className="text-xs text-slate-600 leading-relaxed">{req.prompt}</p>
        {req.needsResponseDetails && (
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField id="resp-date" label="Date the response was sent" required>
              <input id="resp-date" type="date" className={inputCls} value={responseDate} onChange={e => setResponseDate(e.target.value)} />
            </FormField>
            <FormField id="resp-ref" label="Acknowledgement / reference" required>
              <input id="resp-ref" className={inputCls} value={responseReference} onChange={e => setResponseReference(e.target.value)} placeholder="From the authority's portal" />
            </FormField>
          </div>
        )}
        <FormField id="status-note" label={req.needsNote ? 'Note (required)' : 'Note (optional)'} required={req.needsNote}>
          <textarea id="status-note" rows={3} className={inputCls} value={note} onChange={e => setNote(e.target.value)} />
        </FormField>
        {error && <p role="alert" className="text-xs text-rose-700 font-medium">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">Cancel</button>
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold">{saving ? 'Saving…' : 'Record change'}</button>
        </div>
      </form>
    </Modal>
  );
};
