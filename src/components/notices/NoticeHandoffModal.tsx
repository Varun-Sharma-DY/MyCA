import React, { useMemo, useState } from 'react';
import { Copy, Download } from 'lucide-react';
import { Modal } from '../common/Modal';
import { AsyncButton, Button } from '../ui/Button';
import { INPUT } from '../ui/fieldStyles';
import type { Business, GovernmentNotice, NoticeExplanation } from '../../types';
import { noticeService } from '../../services/noticeService';

interface Props {
  notice: GovernmentNotice;
  business: Business | null;
  explanation: NoticeExplanation;
  canManage: boolean;
  onClose: () => void;
  onPrepared: () => Promise<void>;
  onShared: (note: string) => Promise<void>;
}

/** Prepares text for a professional. Nothing is sent: the user copies or downloads it and shares it themselves. */
export const NoticeHandoffModal: React.FC<Props> = ({ notice, business, explanation, canManage, onClose, onPrepared, onShared }) => {
  const text = useMemo(() => noticeService.buildHandoffText(notice, business, explanation), [notice, business, explanation]);
  const [note, setNote] = useState('');
  const [attested, setAttested] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const run = async (fn: () => Promise<void>, ok: string) => {
    setError(null);
    try { await fn(); setMsg(ok); } catch (e: any) { setError(e?.message || 'Something went wrong.'); }
  };

  const copy = () => run(async () => { await navigator.clipboard.writeText(text); await onPrepared(); }, 'Copied. Paste it into an email or message to your professional yourself. MyCA has not sent anything.');
  const download = () => run(async () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url; a.download = `notice-handoff-${notice.referenceNumber.replace(/[^a-z0-9]+/gi, '-')}.txt`;
    a.click(); URL.revokeObjectURL(url);
    await onPrepared();
  }, 'Downloaded. Share it with your professional yourself. MyCA has not sent anything.');

  return (
    <Modal isOpen onClose={onClose} title="Get Professional Assistance" description="A package your professional can read. Prepared here; sent by you." maxWidth="3xl" id="notice-handoff-modal">
      <div className="space-y-4 text-xs">
        <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 leading-relaxed">
          MyCA does not contact professionals or authorities. It can prepare this package; you decide who receives it and when.
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg border border-slate-200 bg-white space-y-1">
            <p className="font-bold text-slate-900">Why this may need a professional</p>
            <ul className="list-disc pl-4 text-slate-700 space-y-0.5">{explanation.professional.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
          </div>
          <div className="p-3 rounded-lg border border-slate-200 bg-white space-y-1">
            <p className="font-bold text-slate-900">What they can review</p>
            <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
              <li>The notice, its deadline and what it asks</li>
              <li>{notice.attachments.length} document{notice.attachments.length === 1 ? '' : 's'} and {notice.timeline.length} notes/actions on file</li>
              <li>Whether the figures in your records support a reply</li>
            </ul>
          </div>
        </div>

        <pre className="p-3 rounded-lg border border-slate-200 bg-slate-50 text-[11px] leading-relaxed whitespace-pre-wrap break-words max-h-64 overflow-y-auto font-mono" aria-label="Handoff package text">{text}</pre>

        <div className="flex flex-wrap gap-2">
          <AsyncButton
            leadingIcon={<Copy size={13} />}
            successLabel="Copied"
            onAction={async () => {
              setError(null);
              await navigator.clipboard.writeText(text);
              await onPrepared();
              setMsg('Copied. Paste it into an email or message to your professional yourself. MyCA has not sent anything.');
            }}
            onError={e => setError((e as Error)?.message || 'Could not copy. Select the text above and copy it yourself.')}
          >
            Copy text
          </AsyncButton>
          <Button variant="secondary" leadingIcon={<Download size={13} />} onClick={download}>Download .txt</Button>
        </div>

        {canManage && (
          <div className="p-3 rounded-lg border border-slate-200 space-y-2">
            <p className="font-bold text-slate-900">After you have shared it</p>
            <input aria-label="Who did you share it with" value={note} onChange={e => setNote(e.target.value)} placeholder="Who did you share it with? (optional)" className={INPUT} />
            <label className="flex items-start gap-2 text-slate-700"><input type="checkbox" checked={attested} onChange={e => setAttested(e.target.checked)} className="mt-0.5 accent-indigo-600" /> I shared this package myself. MyCA cannot confirm delivery.</label>
            <Button variant="ink" size="sm" disabled={!attested} onClick={() => run(() => onShared(note), 'Recorded in the notice history.')}>Record that I shared it</Button>
          </div>
        )}

        {msg && <p role="status" className="text-emerald-700 font-medium">{msg}</p>}
        {error && <p role="alert" className="text-rose-700 font-medium">{error}</p>}
      </div>
    </Modal>
  );
};
