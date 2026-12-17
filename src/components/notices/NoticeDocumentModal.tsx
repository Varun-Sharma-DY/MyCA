import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import { INPUT, SELECT, FILE_INPUT } from '../ui/fieldStyles';
import { Button } from '../ui/Button';
import { SegmentedControl } from '../ui/SegmentedControl';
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
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add a document"
      description="Documents are never removed. A replacement is added alongside the one it replaces."
      maxWidth="lg"
      id="notice-document-modal"
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="notice-document-form" status={saving ? 'pending' : 'idle'} pendingLabel="Adding…">Add document</Button>
        </div>
      }
    >
      <form id="notice-document-form" onSubmit={submit} className="space-y-4" noValidate>
        <SegmentedControl<'UPLOAD' | 'RECORD'>
          ariaLabel="Document source"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'UPLOAD', label: 'Upload a file' },
            { value: 'RECORD', label: 'Use a stored record' }
          ]}
        />

        <FormField id="doc-kind" label="What is it?">
          <select id="doc-kind" className={SELECT} value={kind} onChange={e => setKind(e.target.value as NoticeAttachmentKind)}>
            {(Object.keys(KIND_LABEL) as NoticeAttachmentKind[]).map(k => <option key={k} value={k}>{KIND_LABEL[k]}</option>)}
          </select>
        </FormField>

        {mode === 'UPLOAD' ? (
          <FormField id="doc-file" label="File" description="This demo build records the file name and size; it does not store the contents.">
            <input id="doc-file" type="file" className={FILE_INPUT} onChange={e => setFile(e.target.files?.[0] ?? null)} />
          </FormField>
        ) : (
          <FormField id="doc-record" label="Business record" description="The record is reused, not copied. It stays in Business Records.">
            <select id="doc-record" className={SELECT} value={recordId} onChange={e => setRecordId(e.target.value)}>
              <option value="">Choose a record…</option>
              {current.map(r => <option key={r.id} value={r.id}>{r.name} ({r.period.label})</option>)}
            </select>
          </FormField>
        )}

        {notice.attachments.length > 0 && (
          <FormField id="doc-supersedes" label="Replaces an earlier document? (optional)">
            <select id="doc-supersedes" className={SELECT} value={supersedesId} onChange={e => setSupersedesId(e.target.value)}>
              <option value="">No, this is an additional document</option>
              {notice.attachments.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </FormField>
        )}

        <FormField id="doc-note" label="Note (optional)">
          <input id="doc-note" className={INPUT} value={note} onChange={e => setNote(e.target.value)} />
        </FormField>

        {error && <p role="alert" className="text-xs text-rose-700 font-medium">{error}</p>}
      </form>
    </Modal>
  );
};
