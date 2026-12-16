import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import type { BusinessRecordItem, GovernmentNotice, NoticeAttachmentKind } from '../../types';
import { formatFileSize, normalizeFileFormat } from '../../utils/recordExtraction';
import type { NoticeDocumentInput } from '../../hooks/useNotices';

interface Props {
  isOpen: boolean;
  notice: GovernmentNotice;
  records: BusinessRecordItem[];
  onClose: () => void;
  onAdd: (doc: NoticeDocumentInput) => Promise<void>;
}

const KIND_LABEL: Record<NoticeAttachmentKind, string> = {
  NOTICE_COPY: 'Copy of the notice',
  REPLY_DRAFT: 'Reply or draft reply',
  SUPPORTING_EVIDENCE: 'Supporting evidence',
  ACKNOWLEDGEMENT: 'Acknowledgement / receipt'
};

const inputCls = 'w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

export const NoticeDocumentModal: React.FC<Props> = ({ isOpen, notice, records, onClose, onAdd }) => {
  const [mode, setMode] = useState<'UPLOAD' | 'RECORD'>('UPLOAD');
  const [kind, setKind] = useState<NoticeAttachmentKind>('SUPPORTING_EVIDENCE');
  const [file, setFile] = useState<File | null>(null);
  const [recordId, setRecordId] = useState('');
  const [supersedesId, setSupersedesId] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) { setMode('UPLOAD'); setKind('SUPPORTING_EVIDENCE'); setFile(null); setRecordId(''); setSupersedesId(''); setNote(''); setError(null); }
  }, [isOpen]);

  const current = records.filter(r => r.isCurrentVersion);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    let doc: NoticeDocumentInput;
    if (mode === 'UPLOAD') {
      if (!file) { setError('Choose a file to attach.'); return; }
      doc = { kind, name: file.name, sizeLabel: formatFileSize(file.size), format: normalizeFileFormat(file.name), supersedesId: supersedesId || undefined, note: note.trim() || undefined };
    } else {
      const rec = records.find(r => r.id === recordId);
      if (!rec) { setError('Choose a stored record.'); return; }
      doc = { kind, name: rec.name, sizeLabel: rec.fileSizeFormatted, format: rec.format, recordId: rec.id, supersedesId: supersedesId || undefined, note: note.trim() || undefined };
    }
    setSaving(true);
    try {
      await onAdd(doc);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Could not add the document.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add a document" description="Documents are never removed. A replacement is added alongside the one it replaces." maxWidth="lg" id="notice-document-modal">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="flex gap-1.5 text-xs font-semibold" role="tablist" aria-label="Document source">
          {(['UPLOAD', 'RECORD'] as const).map(m => (
            <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-lg border ${mode === m ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-300'}`}>
              {m === 'UPLOAD' ? 'Upload a file' : 'Use a stored record'}
            </button>
          ))}
        </div>

        <FormField id="doc-kind" label="What is it?">
          <select id="doc-kind" className={inputCls} value={kind} onChange={e => setKind(e.target.value as NoticeAttachmentKind)}>
            {(Object.keys(KIND_LABEL) as NoticeAttachmentKind[]).map(k => <option key={k} value={k}>{KIND_LABEL[k]}</option>)}
          </select>
        </FormField>

        {mode === 'UPLOAD' ? (
          <FormField id="doc-file" label="File" description="This demo build records the file name and size; it does not store the contents.">
            <input id="doc-file" type="file" className="text-xs" onChange={e => setFile(e.target.files?.[0] ?? null)} />
          </FormField>
        ) : (
          <FormField id="doc-record" label="Business record" description="The record is reused, not copied. It stays in Business Records.">
            <select id="doc-record" className={inputCls} value={recordId} onChange={e => setRecordId(e.target.value)}>
              <option value="">Choose a record…</option>
              {current.map(r => <option key={r.id} value={r.id}>{r.name} ({r.period.label})</option>)}
            </select>
          </FormField>
        )}

        {notice.attachments.length > 0 && (
          <FormField id="doc-supersedes" label="Replaces an earlier document? (optional)">
            <select id="doc-supersedes" className={inputCls} value={supersedesId} onChange={e => setSupersedesId(e.target.value)}>
              <option value="">No, this is an additional document</option>
              {notice.attachments.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </FormField>
        )}

        <FormField id="doc-note" label="Note (optional)">
          <input id="doc-note" className={inputCls} value={note} onChange={e => setNote(e.target.value)} />
        </FormField>

        {error && <p role="alert" className="text-xs text-rose-700 font-medium">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">Cancel</button>
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold">{saving ? 'Adding…' : 'Add document'}</button>
        </div>
      </form>
    </Modal>
  );
};
