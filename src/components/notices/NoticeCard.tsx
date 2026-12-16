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
    className="w-full text-left bg-white rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-xs transition-all p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 shadow-2xs"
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
      <h3 className="text-sm font-bold text-slate-900 leading-snug">{notice.title}</h3>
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

    <ChevronRight size={16} className="text-slate-400 self-center hidden sm:block shrink-0" aria-hidden="true" />
  </button>
);
