import React from 'react';
import { AlertTriangle, CalendarClock, CheckCircle2, Clock, Lock, HelpCircle } from 'lucide-react';
import type { GovernmentNotice, NoticeDeadlineState, NoticeStatus } from '../../types';
import { NOTICE_STATUS_LABEL, getNoticeDeadline } from '../../services/noticeLogic';

const STATUS_STYLE: Record<NoticeStatus, string> = {
  NEW: 'bg-sky-50 text-sky-800 border-sky-200',
  UNDER_REVIEW: 'bg-violet-50 text-violet-800 border-violet-200',
  ACTION_REQUIRED: 'bg-rose-50 text-rose-800 border-rose-200',
  RESPONDED: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  CLOSED: 'bg-slate-100 text-slate-600 border-slate-200'
};

export const NoticeStatusBadge: React.FC<{ status: NoticeStatus }> = ({ status }) => (
  <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wide ${STATUS_STYLE[status]}`}>
    {NOTICE_STATUS_LABEL[status]}
  </span>
);

const DEADLINE_STYLE: Record<NoticeDeadlineState, { box: string; text: string; icon: React.ElementType }> = {
  OVERDUE: { box: 'bg-rose-50 border-rose-300', text: 'text-rose-800', icon: AlertTriangle },
  DUE_TODAY: { box: 'bg-rose-50 border-rose-300', text: 'text-rose-800', icon: AlertTriangle },
  DUE_SOON: { box: 'bg-amber-50 border-amber-300', text: 'text-amber-900', icon: Clock },
  UPCOMING: { box: 'bg-slate-50 border-slate-200', text: 'text-slate-800', icon: CalendarClock },
  NONE: { box: 'bg-amber-50/60 border-amber-200 border-dashed', text: 'text-amber-900', icon: HelpCircle },
  MET: { box: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800', icon: CheckCircle2 },
  CLOSED: { box: 'bg-slate-50 border-slate-200', text: 'text-slate-500', icon: Lock }
};

const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/** The deadline is the most important fact about an open notice, so it gets its own prominent block. */
export const DeadlineBlock: React.FC<{ notice: GovernmentNotice; size?: 'card' | 'banner' }> = ({ notice, size = 'card' }) => {
  const info = getNoticeDeadline(notice);
  const s = DEADLINE_STYLE[info.state];
  const Icon = s.icon;
  const banner = size === 'banner';
  return (
    <div
      className={`rounded-lg border ${s.box} ${banner ? 'p-4 flex items-center gap-4' : 'p-2.5 min-w-[112px] text-center sm:text-left'}`}
      data-deadline-state={info.state}
      aria-label={`Response deadline: ${info.headline}`}
    >
      {banner && <Icon size={26} className={s.text} aria-hidden="true" />}
      <div>
        <p className="text-[10px] uppercase font-mono text-slate-500 flex items-center gap-1 justify-center sm:justify-start">
          {!banner && <Icon size={11} className={s.text} aria-hidden="true" />}
          Response deadline
        </p>
        <p className={`font-extrabold leading-tight ${s.text} ${banner ? 'text-xl' : 'text-sm'}`}>{info.headline}</p>
        {notice.responseDeadline && (
          <p className={`text-slate-600 ${banner ? 'text-xs mt-0.5' : 'text-[11px]'}`}>{fmtDate(notice.responseDeadline)}</p>
        )}
        {banner && info.detail && <p className="text-xs text-slate-600 mt-1">{info.detail}</p>}
      </div>
    </div>
  );
};
