import React from 'react';
import { ChevronRight, FileText, Link2 } from 'lucide-react';
import type { ComplianceItem, GovernmentNotice } from '../../types';
import { DeadlineBlock, NoticeStatusBadge } from './NoticeBadges';
import { NOTICE_AUTHORITY_LABEL, NOTICE_CATEGORY_LABEL } from '../../services/noticeLogic';

interface Props {
  notice: GovernmentNotice;
  relatedCompliance?: ComplianceItem;
  onOpen: (id: string) => void;
}

export const NoticeCard: React.FC<Props> = ({ notice, relatedCompliance, onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(notice.id)}
    className="group glass flex w-full flex-col gap-3 rounded-2xl p-4 text-left transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--glass-shadow-raised)] active:translate-y-0 sm:flex-row sm:gap-4"
    id={`notice-card-${notice.id}`}
    aria-label={`Open notice ${notice.referenceNumber}`}
  >
    <div className="sm:w-36 shrink-0"><DeadlineBlock notice={notice} /></div>

    <div className="min-w-0 flex-1 space-y-1.5">
      <div className="flex items-center gap-2 flex-wrap">
        <NoticeStatusBadge status={notice.status} />
        <span className="text-[10px] font-mono text-slate-500">{NOTICE_AUTHORITY_LABEL[notice.authority]}</span>
        <span className="text-[10px] font-mono text-slate-400">·</span>
        <span className="text-[10px] font-mono text-slate-500">{NOTICE_CATEGORY_LABEL[notice.category]}</span>
      </div>
      <h3 className="text-[14px] font-bold leading-snug text-slate-900 group-hover:text-indigo-800">{notice.title}</h3>
      <p className="text-[11px] text-slate-500 font-mono">
        Ref {notice.referenceNumber} · dated {new Date(notice.noticeDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
        {notice.periodLabel ? ` · ${notice.periodLabel}` : ''}
        {notice.amountInvolved !== undefined ? ` · ₹${notice.amountInvolved.toLocaleString('en-IN')}` : ''}
      </p>
      <div className="flex items-center gap-3 text-[11px] text-slate-500 flex-wrap">
        <span className="inline-flex items-center gap-1"><FileText size={11} /> {notice.attachments.length} document{notice.attachments.length === 1 ? '' : 's'}</span>
        {relatedCompliance && (
          <span className="inline-flex items-center gap-1"><Link2 size={11} /> {relatedCompliance.code}</span>
        )}
      </div>
    </div>

    <ChevronRight size={17} className="hidden shrink-0 self-center text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600 sm:block" aria-hidden="true" />
  </button>
);
