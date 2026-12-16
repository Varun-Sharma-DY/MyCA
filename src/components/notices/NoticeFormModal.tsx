import React, { useEffect, useState } from 'react';
import { Modal } from '../common/Modal';
import { FormField } from '../common/FormField';
import type { ComplianceItem, GovernmentNotice, NoticeAuthority, NoticeCategory } from '../../types';
import {
  NOTICE_AUTHORITY_LABEL,
  NOTICE_CATEGORY_LABEL,
  NoticeInput,
  validateNoticeInput
} from '../../services/noticeLogic';
import { NoticeValidationError } from '../../services/noticeService';
import { formatFileSize, normalizeFileFormat } from '../../utils/recordExtraction';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  compliances: ComplianceItem[];
  /** When set the form edits this notice's details instead of recording a new one. */
  editing?: GovernmentNotice;
  onSubmit: (input: NoticeInput, firstDocument?: { name: string; sizeLabel?: string; format?: string }) => Promise<void>;
}

const inputCls = 'w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500';

const EMPTY = {
  referenceNumber: '', authority: 'GST' as NoticeAuthority, category: 'SCRUTINY' as NoticeCategory, title: '',
  noticeDate: '', receivedDate: '', responseDeadline: '', relatedComplianceId: '', periodLabel: '', amount: '', summary: '', portalUrl: ''
};

export const NoticeFormModal: React.FC<Props> = ({ isOpen, onClose, compliances, editing, onSubmit }) => {
  const [f, setF] = useState(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrors({}); setFormError(null); setFile(null);
    setF(editing ? {
      referenceNumber: editing.referenceNumber, authority: editing.authority, category: editing.category, title: editing.title,
      noticeDate: editing.noticeDate, receivedDate: editing.receivedDate ?? '', responseDeadline: editing.responseDeadline ?? '',
      relatedComplianceId: editing.relatedComplianceId ?? '', periodLabel: editing.periodLabel ?? '',
      amount: editing.amountInvolved !== undefined ? String(editing.amountInvolved) : '', summary: editing.summary, portalUrl: editing.portalUrl ?? ''
    } : EMPTY);
  }, [isOpen, editing]);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF(p => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = f.amount.trim() === '' ? undefined : Number(f.amount.replace(/[₹,\s]/g, ''));
    const input: NoticeInput = {
      referenceNumber: f.referenceNumber, authority: f.authority, category: f.category, title: f.title,
      noticeDate: f.noticeDate, receivedDate: f.receivedDate || undefined, responseDeadline: f.responseDeadline || undefined,
      relatedComplianceId: f.relatedComplianceId || undefined, periodLabel: f.periodLabel.trim() || undefined,
      amountInvolved: amount, summary: f.summary, portalUrl: f.portalUrl.trim() || undefined
    };
    const found = validateNoticeInput(input);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true); setFormError(null);
    try {
      await onSubmit(input, file ? { name: file.name, sizeLabel: formatFileSize(file.size), format: normalizeFileFormat(file.name) } : undefined);
      onClose();
    } catch (err: any) {
      if (err instanceof NoticeValidationError) setErrors(err.fieldErrors);
      else setFormError(err?.message || 'Could not save the notice.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editing ? 'Edit notice details' : 'Record a government notice'} description="Enter what is printed on the notice. MyCA stores it and helps you track it; it does not reply to any authority." maxWidth="2xl" id="notice-form-modal">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField id="ntc-ref" label="Notice / reference number" required error={errors.referenceNumber}>
            <input id="ntc-ref" className={inputCls} value={f.referenceNumber} onChange={set('referenceNumber')} placeholder="e.g. ZD2704250178341" />
          </FormField>
          <FormField id="ntc-title" label="Short title" required error={errors.title}>
            <input id="ntc-title" className={inputCls} value={f.title} onChange={set('title')} placeholder="e.g. GST scrutiny notice for March 2025" />
          </FormField>
          <FormField id="ntc-authority" label="Authority">
            <select id="ntc-authority" className={inputCls} value={f.authority} onChange={set('authority')}>
              {(Object.keys(NOTICE_AUTHORITY_LABEL) as NoticeAuthority[]).map(k => <option key={k} value={k}>{NOTICE_AUTHORITY_LABEL[k]}</option>)}
            </select>
          </FormField>
          <FormField id="ntc-category" label="Type of notice">
            <select id="ntc-category" className={inputCls} value={f.category} onChange={set('category')}>
              {(Object.keys(NOTICE_CATEGORY_LABEL) as NoticeCategory[]).map(k => <option key={k} value={k}>{NOTICE_CATEGORY_LABEL[k]}</option>)}
            </select>
          </FormField>
          <FormField id="ntc-date" label="Notice date" required error={errors.noticeDate} description="The date printed on the notice.">
            <input id="ntc-date" type="date" className={inputCls} value={f.noticeDate} onChange={set('noticeDate')} />
          </FormField>
          <FormField id="ntc-received" label="Date received" error={errors.receivedDate}>
            <input id="ntc-received" type="date" className={inputCls} value={f.receivedDate} onChange={set('receivedDate')} />
          </FormField>
          <FormField id="ntc-deadline" label="Response deadline" error={errors.responseDeadline} description="Leave blank only if the notice gives no date. MyCA will flag it.">
            <input id="ntc-deadline" type="date" className={inputCls} value={f.responseDeadline} onChange={set('responseDeadline')} />
          </FormField>
          <FormField id="ntc-compliance" label="Related compliance">
            <select id="ntc-compliance" className={inputCls} value={f.relatedComplianceId} onChange={set('relatedComplianceId')}>
              <option value="">None / not sure</option>
              {compliances.map(c => <option key={c.id} value={c.id}>{c.code}: {c.name}</option>)}
            </select>
          </FormField>
          <FormField id="ntc-period" label="Period concerned">
            <input id="ntc-period" className={inputCls} value={f.periodLabel} onChange={set('periodLabel')} placeholder="e.g. March 2025 or AY 2024-25" />
          </FormField>
          <FormField id="ntc-amount" label="Amount involved (₹)" error={errors.amountInvolved}>
            <input id="ntc-amount" inputMode="numeric" className={inputCls} value={f.amount} onChange={set('amount')} placeholder="Optional" />
          </FormField>
        </div>

        <FormField id="ntc-summary" label="What the notice asks, in your words" required error={errors.summary} description="This is your own summary. MyCA treats it as user-entered, not verified.">
          <textarea id="ntc-summary" rows={3} className={inputCls} value={f.summary} onChange={set('summary')} />
        </FormField>

        {!editing && (
          <FormField id="ntc-file" label="Upload the notice (optional)" description="PDF or image of the notice. This demo build records the file name and size; it does not store the file contents.">
            <input id="ntc-file" type="file" accept=".pdf,.png,.jpg,.jpeg" className="text-xs" onChange={e => setFile(e.target.files?.[0] ?? null)} />
          </FormField>
        )}

        {formError && <p role="alert" className="text-xs text-rose-700 font-medium">{formError}</p>}
        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">Cancel</button>
          <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold">
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Record notice'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
