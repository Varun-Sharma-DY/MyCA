import React from 'react';
import { ChevronRight, FileText, Link2 } from 'lucide-react';
import type { ComplianceItem, GovernmentNotice } from '../../types';
import { DeadlineBlock, NoticeStatusBadge } from './NoticeBadges';
import { NOTICE_AUTHORITY_LABEL, NOTICE_CATEGORY_LABEL } from '../../services/noticeLogic';
import { formatDate } from '../../utils/dates';

interface Props {
  notice: GovernmentNotice;
  relatedCompliance?: ComplianceItem;
  onOpen: (id: string) => void;
}

export const NoticeCard: React.FC<Props> = ({ notice, relatedCompliance, onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(notice.id)}
    className="group glass flex w-full flex-col gap-3 rounded-2xl p-4 text-left sm:flex-row sm:gap-4"
    id={`notice-card-${notice.id}`}
    aria-label={`Open notice ${notice.referenceNumber}`}
  >
    <div className="sm:w-36 shrink-0"><DeadlineBlock notice={notice} /></div>

    <div className="min-w-0 flex-1 space-y-1.5">
      <div className="flex items-center gap-2 flex-wrap">
        <NoticeStatusBadge status={notice.status} />
        <span className="text-xs text-slate-500">{NOTICE_AUTHORITY_LABEL[notice.authority]} · {NOTICE_CATEGORY_LABEL[notice.category]}</span>
      </div>
      <h3 className="text-[14px] font-bold leading-snug text-slate-900 group-hover:text-indigo-800">{notice.title}</h3>
      {/* Each fact keeps its separator, so a wrapped line never starts with "·" */}
      <p className="flex flex-wrap gap-x-1.5 text-xs text-slate-500">
        <span className="whitespace-nowrap">Ref <span className="font-mono text-[11.5px] text-slate-600">{notice.referenceNumber}</span></span>
        <span className="whitespace-nowrap">· Dated {formatDate(notice.noticeDate)}</span>
        {notice.periodLabel && <span className="whitespace-nowrap">· {notice.periodLabel}</span>}
        {notice.amountInvolved !== undefined && <span className="whitespace-nowrap tabular-nums">· ₹{notice.amountInvolved.toLocaleString('en-IN')}</span>}
      </p>
      <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
        <span className="inline-flex items-center gap-1"><FileText size={11} /> {notice.attachments.length} document{notice.attachments.length === 1 ? '' : 's'}</span>
        {relatedCompliance && (
          <span className="inline-flex items-center gap-1"><Link2 size={11} /> {relatedCompliance.code}</span>
        )}
      </div>
    </div>

    <ChevronRight size={17} className="hidden shrink-0 self-center text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600 sm:block" aria-hidden="true" />
  </button>
);
