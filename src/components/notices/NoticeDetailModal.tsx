import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FileText, Lightbulb, Link2, Pencil, Plus, Sparkles } from 'lucide-react';
import { Modal } from '../common/Modal';
import { TierBadge } from '../common/TierBadge';
import { DeadlineBlock, NoticeStatusBadge } from './NoticeBadges';
import { NoticeStatusModal } from './NoticeStatusModal';
import { NoticeDocumentModal } from './NoticeDocumentModal';
import { NoticeExplanationPanel } from './NoticeExplanationPanel';
import { NoticeHandoffModal } from './NoticeHandoffModal';
import type { BusinessRecordItem, NoticeExplanation, NoticeStatus } from '../../types';
import { NOTICE_AUTHORITY_LABEL, NOTICE_CATEGORY_LABEL, NOTICE_STATUS_LABEL, allowedTransitions } from '../../services/noticeLogic';
import { noticeService } from '../../services/noticeService';
import { usePermissions } from '../../context/PermissionContext';
import type { UseNoticesResult } from '../../hooks/useNotices';

interface Props {
  noticeId: string | null;
  notices: UseNoticesResult;
  records: BusinessRecordItem[];
  onClose: () => void;
  onEdit: (id: string) => void;
  onOpenComplianceWorkflow?: (complianceId: string) => void;
}

const TIMELINE_LABEL: Record<string, string> = {
  CREATED: 'Recorded', NOTE: 'Note', ACTION_TAKEN: 'Action taken', STATUS_CHANGE: 'Status change',
  DEADLINE_CHANGED: 'Deadline changed', DOCUMENT_ADDED: 'Document added', HANDOFF_PREPARED: 'Handoff prepared', HANDOFF_SHARED: 'Shared with professional'
};

const KIND_LABEL: Record<string, string> = {
  NOTICE_COPY: 'Notice copy', REPLY_DRAFT: 'Reply / draft', SUPPORTING_EVIDENCE: 'Evidence', ACKNOWLEDGEMENT: 'Acknowledgement'
};

const fmt = (d: string) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

export const NoticeDetailModal: React.FC<Props> = ({ noticeId, notices, records, onClose, onEdit, onOpenComplianceWorkflow }) => {
  const { can } = usePermissions();
  const canManage = can('notices.manage');
  const notice = notices.notices.find(n => n.id === noticeId);
  const related = notice?.relatedComplianceId ? notices.compliances.find(c => c.id === notice.relatedComplianceId) : undefined;

  const [statusTarget, setStatusTarget] = useState<NoticeStatus | null>(null);
  const [docOpen, setDocOpen] = useState(false);
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [explanation, setExplanation] = useState<NoticeExplanation | null>(null);
  const [entryType, setEntryType] = useState<'NOTE' | 'ACTION_TAKEN'>('NOTE');
  const [entryText, setEntryText] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { setExplanation(null); setEntryText(''); setError(null); }, [noticeId]);

  const timeline = useMemo(() => (notice ? [...notice.timeline].sort((a, b) => b.at.localeCompare(a.at)) : []), [notice]);
  if (!notice) return null;

  const explain = async () => {
    const count = await notices.openDiscrepancyCount(notice.relatedComplianceId);
    setExplanation(noticeService.explain(notice, { relatedCompliance: related, openDiscrepancyCount: count }));
  };

  const addEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await notices.addEntry(notice.id, entryType, entryText);
      setEntryText('');
    } catch (err: any) {
      setError(err?.message || 'Could not save.');
    }
  };

  const openHelp = async () => {
    if (!explanation) await explain();
    setHandoffOpen(true);
  };

  const transitions = allowedTransitions(notice.status);
  const supersededIds = new Set(notice.attachments.map(a => a.supersedesId).filter(Boolean));

  return (
    <>
      <Modal isOpen onClose={onClose} title={notice.title} description={`${NOTICE_AUTHORITY_LABEL[notice.authority]} · ${NOTICE_CATEGORY_LABEL[notice.category]} · Ref ${notice.referenceNumber}`} maxWidth="4xl" id="notice-detail-modal">
        <div className="space-y-5 text-xs">
          <DeadlineBlock notice={notice} size="banner" />

          {!canManage && (
            <p role="note" className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600">View only: your role can read this notice but not change it.</p>
          )}

          <section className="space-y-2" aria-label="Status">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Status</span>
              <NoticeStatusBadge status={notice.status} />
              {canManage && (
                <button type="button" onClick={() => onEdit(notice.id)} className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900"><Pencil size={11} /> Edit details</button>
              )}
            </div>
            {canManage && (
              <div className="flex flex-wrap gap-1.5">
                {transitions.map(t => (
                  <button key={t} type="button" onClick={() => setStatusTarget(t)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-slate-700">
                    {notice.status === 'CLOSED' ? 'Reopen as ' : 'Move to '}{NOTICE_STATUS_LABEL[t]}
                  </button>
                ))}
              </div>
            )}
            {notice.responseRecordedAt && (
              <p className="text-slate-600">Response recorded by you on {new Date(notice.responseRecordedAt).toLocaleDateString('en-IN')}{notice.responseReference ? `, reference ${notice.responseReference}` : ''}. MyCA did not submit it.</p>
            )}
            {notice.closedReason && notice.status === 'CLOSED' && <p className="text-slate-600">Closed: {notice.closedReason}</p>}
          </section>

          <section className="space-y-2" aria-label="What the notice says">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">What the notice says</h4>
              <TierBadge tier="USER_ENTERED" withRank />
            </div>
            <p className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 leading-relaxed">{notice.summary}</p>
            <p className="text-[11px] text-slate-500">This is the summary entered by {notice.createdBy}. The notice document itself is the authoritative source.</p>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                ['Notice date', new Date(notice.noticeDate).toLocaleDateString('en-IN')],
                ['Received', notice.receivedDate ? new Date(notice.receivedDate).toLocaleDateString('en-IN') : 'Not recorded'],
                ['Period', notice.periodLabel ?? 'Not recorded'],
                ['Amount', notice.amountInvolved !== undefined ? `₹${notice.amountInvolved.toLocaleString('en-IN')}` : 'Not stated']
              ].map(([k, v]) => (
                <div key={k} className="p-2 rounded-lg bg-white border border-slate-200"><dt className="text-[10px] uppercase text-slate-500">{k}</dt><dd className="font-semibold text-slate-900">{v}</dd></div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              {related && (
                <button type="button" disabled={!onOpenComplianceWorkflow} onClick={() => { onClose(); onOpenComplianceWorkflow?.(related.id); }} className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-800">
                  <Link2 size={12} /> Related compliance: {related.code}
                </button>
              )}
              {notice.portalUrl && (
                <a href={notice.portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900"><ExternalLink size={12} /> Open the authority's portal</a>
              )}
            </div>
          </section>

          <section className="space-y-2" aria-label="Documents">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Documents and evidence ({notice.attachments.length})</h4>
              {canManage && <button type="button" onClick={() => setDocOpen(true)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white font-semibold"><Plus size={12} /> Add document</button>}
            </div>
            {notice.attachments.length === 0 ? (
              <p className="p-3 rounded-lg border border-dashed border-slate-300 text-slate-500">No documents yet. Add a copy of the notice and anything you send in reply.</p>
            ) : (
              <ul className="space-y-1.5">
                {notice.attachments.map(a => (
                  <li key={a.id} className={`p-2.5 rounded-lg border border-slate-200 bg-white flex items-start gap-2 ${supersededIds.has(a.id) ? 'opacity-60' : ''}`}>
                    <FileText size={14} className="text-slate-400 mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900 break-words">{a.name}{supersededIds.has(a.id) && <span className="ml-1.5 text-[10px] font-normal text-slate-500">(replaced)</span>}</p>
                      <p className="text-[11px] text-slate-500">{KIND_LABEL[a.kind]}{a.sizeLabel ? ` · ${a.sizeLabel}` : ''} · added by {a.addedBy}, {fmt(a.addedAt)}{a.recordId ? ' · stored record' : ''}</p>
                      {a.note && <p className="text-[11px] text-slate-600">{a.note}</p>}
                    </div>
                    <TierBadge tier={a.kind === 'NOTICE_COPY' || a.kind === 'ACKNOWLEDGEMENT' ? 'OFFICIAL' : 'UPLOADED_RECORD'} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-2" aria-label="Notes and actions">
            <h4 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Notes and actions taken</h4>
            {canManage && (
              <form onSubmit={addEntry} className="flex flex-col sm:flex-row gap-1.5">
                <select aria-label="Entry type" value={entryType} onChange={e => setEntryType(e.target.value as 'NOTE' | 'ACTION_TAKEN')} className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white">
                  <option value="NOTE">Note</option>
                  <option value="ACTION_TAKEN">Action taken</option>
                </select>
                <input aria-label="Note or action" value={entryText} onChange={e => setEntryText(e.target.value)} placeholder="What happened or what was decided?" className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white" />
                <button type="submit" className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Add</button>
              </form>
            )}
            {error && <p role="alert" className="text-rose-700 font-medium">{error}</p>}
            <ol className="space-y-1.5 border-l-2 border-slate-200 pl-3">
              {timeline.map(t => (
                <li key={t.id} className="space-y-0.5">
                  <p className="text-[10px] font-mono text-slate-500">{fmt(t.at)} · {t.by} · <span className="font-semibold">{TIMELINE_LABEL[t.type]}</span>{t.toStatus ? ` (${NOTICE_STATUS_LABEL[t.fromStatus!]} → ${NOTICE_STATUS_LABEL[t.toStatus]})` : ''}</p>
                  <p className="text-slate-800 leading-relaxed">{t.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-2" aria-label="Understand this notice">
            {!explanation ? (
              <div className="p-3 rounded-xl border border-violet-200 bg-violet-50/40 flex items-start gap-3 flex-wrap">
                <Sparkles size={16} className="text-violet-600 mt-0.5" />
                <div className="flex-1 min-w-[200px]">
                  <p className="font-bold text-violet-950">Want help understanding this notice?</p>
                  <p className="text-slate-600">MyCA can explain this type of notice using its knowledge base. It is an explanation, not legal or professional advice.</p>
                </div>
                <button type="button" onClick={explain} className="px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-semibold">Explain this notice</button>
              </div>
            ) : (
              <NoticeExplanationPanel explanation={explanation} onGetHelp={openHelp} />
            )}
            <button type="button" onClick={openHelp} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 font-semibold text-slate-800"><Lightbulb size={13} /> Get Professional Assistance</button>
          </section>
        </div>
      </Modal>

      <NoticeStatusModal from={notice.status} to={statusTarget} onClose={() => setStatusTarget(null)} onConfirm={(to, input) => notices.changeStatus(notice.id, to, input).then(() => undefined)} />
      <NoticeDocumentModal isOpen={docOpen} notice={notice} records={records} onClose={() => setDocOpen(false)} onAdd={doc => notices.addDocument(notice.id, doc).then(() => undefined)} />
      {handoffOpen && explanation && (
        <NoticeHandoffModal
          notice={notice}
          business={notices.business}
          explanation={explanation}
          canManage={canManage}
          onClose={() => setHandoffOpen(false)}
          onPrepared={() => notices.recordHandoff(notice.id, 'PREPARED').then(() => undefined)}
          onShared={note => notices.recordHandoff(notice.id, 'SHARED', note).then(() => undefined)}
        />
      )}
    </>
  );
};
