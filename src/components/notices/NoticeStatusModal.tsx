import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import { INPUT, TEXTAREA } from '../ui/fieldStyles';
import { Button } from '../ui/Button';
import type { NoticeStatus } from '../../types';
import { NOTICE_STATUS_LABEL, transitionRequirements } from '../../services/noticeLogic';

interface Props {
  from: NoticeStatus;
  to: NoticeStatus | null;
  onClose: () => void;
  onConfirm: (to: NoticeStatus, input: { note?: string; responseDate?: string; responseReference?: string }) => Promise<void>;
}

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
    <Modal
      isOpen
      onClose={onClose}
      title={`Change status to “${NOTICE_STATUS_LABEL[to]}”`}
      description={`From ${NOTICE_STATUS_LABEL[from]}`}
      maxWidth="lg"
      id="notice-status-modal"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="notice-status-form" status={saving ? 'pending' : 'idle'} pendingLabel="Saving…">Record change</Button>
        </div>
      }
    >
      <form id="notice-status-form" onSubmit={submit} className="space-y-4" noValidate>
        <p className="text-xs text-slate-600 leading-relaxed">{req.prompt}</p>
        {req.needsResponseDetails && (
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField id="resp-date" label="Date the response was sent" required>
              <input id="resp-date" type="date" className={INPUT} value={responseDate} onChange={e => setResponseDate(e.target.value)} />
            </FormField>
            <FormField id="resp-ref" label="Acknowledgement / reference" required>
              <input id="resp-ref" className={INPUT} value={responseReference} onChange={e => setResponseReference(e.target.value)} placeholder="From the authority's portal" />
            </FormField>
          </div>
        )}
        <FormField id="status-note" label={req.needsNote ? 'Note (required)' : 'Note (optional)'} required={req.needsNote}>
          <textarea id="status-note" rows={3} className={TEXTAREA} value={note} onChange={e => setNote(e.target.value)} />
        </FormField>
        {error && <p role="alert" className="text-xs text-rose-700 font-medium">{error}</p>}
      </form>
    </Modal>
  );
};
