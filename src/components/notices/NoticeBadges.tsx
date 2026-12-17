import React from 'react';
import { AlertTriangle, CalendarClock, CheckCircle2, Clock, Lock, HelpCircle } from 'lucide-react';
import type { GovernmentNotice, NoticeDeadlineState, NoticeStatus } from '../../types';
import { NOTICE_STATUS_LABEL, getNoticeDeadline } from '../../services/noticeLogic';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { formatDate } from '../../utils/dates';

const STATUS_STYLE: Record<NoticeStatus, string> = {
  NEW: 'bg-sky-50 text-sky-800 ring-sky-200',
  UNDER_REVIEW: 'bg-violet-50 text-violet-800 ring-violet-200',
  ACTION_REQUIRED: 'bg-rose-50 text-rose-800 ring-rose-200',
  RESPONDED: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  CLOSED: 'bg-slate-100 text-slate-600 ring-slate-200'
};

/** Same recipe as StatusBadge; the label rolls over when the status changes. */
export const NoticeStatusBadge: React.FC<{ status: NoticeStatus }> = ({ status }) => {
  const reduce = useReducedMotion();
  return (
    <span className={`relative inline-flex items-center overflow-hidden rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset transition-[background-color,color,box-shadow] duration-200 ${STATUS_STYLE[status]}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          className="inline-block whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] } }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, transition: { duration: 0.12, ease: [0.55, 0, 1, 0.45] } }}
        >
          {sentenceCase(NOTICE_STATUS_LABEL[status])}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const sentenceCase = (label: string) => label.charAt(0).toUpperCase() + label.slice(1).toLowerCase();

const DEADLINE_STYLE: Record<NoticeDeadlineState, { box: string; text: string; icon: React.ElementType }> = {
  OVERDUE: { box: 'bg-rose-50 border-rose-300', text: 'text-rose-800', icon: AlertTriangle },
  DUE_TODAY: { box: 'bg-rose-50 border-rose-300', text: 'text-rose-800', icon: AlertTriangle },
  DUE_SOON: { box: 'bg-amber-50 border-amber-300', text: 'text-amber-900', icon: Clock },
  UPCOMING: { box: 'bg-slate-50 border-slate-200', text: 'text-slate-800', icon: CalendarClock },
  NONE: { box: 'bg-amber-50/60 border-amber-200 border-dashed', text: 'text-amber-900', icon: HelpCircle },
  MET: { box: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-800', icon: CheckCircle2 },
  CLOSED: { box: 'bg-slate-50 border-slate-200', text: 'text-slate-500', icon: Lock }
};

const fmtDate = (d: string) => formatDate(d);

/** The deadline is the most important fact about an open notice, so it gets its own prominent block. */
export const DeadlineBlock: React.FC<{ notice: GovernmentNotice; size?: 'card' | 'banner' }> = ({ notice, size = 'card' }) => {
  const info = getNoticeDeadline(notice);
  const s = DEADLINE_STYLE[info.state];
  const Icon = s.icon;
  const banner = size === 'banner';
  return (
    <div
      className={`rounded-xl border ${s.box} ${banner ? 'p-4 flex items-center gap-4' : 'p-2.5 min-w-[112px] text-center sm:text-left'}`}
      data-deadline-state={info.state}
      aria-label={`Response deadline: ${info.headline}`}
    >
      {banner && <Icon size={26} className={s.text} aria-hidden="true" />}
      <div>
        <p className="flex items-center justify-center gap-1 whitespace-nowrap text-[11px] font-semibold text-slate-500 sm:justify-start">
          {!banner && <Icon size={11} className={s.text} aria-hidden="true" />}
          Response deadline
        </p>
        <p className={`font-bold leading-tight ${s.text} ${banner ? 'text-xl' : 'text-sm'}`}>{info.headline}</p>
        {notice.responseDeadline && (
          <p className={`text-slate-600 ${banner ? 'text-xs mt-0.5' : 'text-[11px]'}`}>{fmtDate(notice.responseDeadline)}</p>
        )}
        {banner && info.detail && <p className="text-xs text-slate-600 mt-1">{info.detail}</p>}
      </div>
    </div>
  );
};
