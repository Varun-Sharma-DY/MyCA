import React from 'react';
import { CalendarDeadline } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { ArrowRight, HelpCircle, Repeat } from 'lucide-react';
import { formatDate, formatDueRelative, formatFrequency } from '../../utils/dates';
import { formatCode } from '../../utils/labels';

interface DeadlineCardProps {
  deadline: CalendarDeadline;
  onSelect: (deadline: CalendarDeadline) => void;
  onViewEvidence?: (deadline: CalendarDeadline) => void;
}

export const DeadlineCard: React.FC<DeadlineCardProps> = ({ deadline, onSelect, onViewEvidence }) => {
  const isOverdue = deadline.status === 'OVERDUE';
  const isNotApplicable = deadline.status === 'NOT_APPLICABLE';
  const due = new Date(deadline.dueDate);

  return (
    <article
      className={`glass group relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl p-4 sm:flex-row sm:items-center ${isNotApplicable ? 'opacity-85' : ''}`}
      aria-labelledby={`deadline-${deadline.id}`}
      data-lift={isNotApplicable ? undefined : ''}
    >
      <div
        onClick={() => !isNotApplicable && onSelect(deadline)}
        className={`flex min-w-0 items-start gap-4 ${isNotApplicable ? '' : 'cursor-pointer'}`}
      >
        <time
          dateTime={deadline.dueDate}
          className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl ring-1 ${
            isOverdue ? 'bg-rose-50 ring-rose-200' : deadline.status === 'DUE_SOON' ? 'bg-amber-50 ring-amber-200' : 'bg-white/80 ring-slate-900/[0.08]'
          }`}
        >
          <span className="text-[11px] font-semibold leading-none text-slate-500">
            {due.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' })}
          </span>
          <span className="mt-1 font-display text-xl font-semibold leading-none text-slate-900 tabular-nums">{due.getUTCDate()}</span>
        </time>

        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-900/[0.06] px-1.5 py-0.5 font-mono text-xs font-bold text-slate-800">{deadline.code}</span>
            <span className="text-xs font-medium text-slate-500">
              {formatCode(deadline.category)} · {formatFrequency(deadline.frequency)}
            </span>
            {deadline.isRecurring && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500" title="Recurring obligation">
                <Repeat size={11} aria-hidden="true" />
                <span>Recurring</span>
              </span>
            )}
            {deadline.hasGovernmentExtension && (
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200">
                Extension granted
              </span>
            )}
          </div>

          <h3 id={`deadline-${deadline.id}`} className="text-[14px] font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-800">
            {deadline.title}
          </h3>

          <p className="mt-0.5 text-xs text-slate-500">Due date fixed by: {deadline.statutoryAuthority}</p>

          {!isNotApplicable && (
            <p className="mt-0.5 text-xs">
              {isOverdue ? (
                <span className="font-bold text-rose-700">{formatDueRelative(deadline.daysRemaining)}</span>
              ) : (
                <span className={deadline.daysRemaining <= 5 ? 'font-bold text-amber-800' : 'text-slate-600'}>
                  {formatDueRelative(deadline.daysRemaining)}
                </span>
              )}
            </p>
          )}

          {deadline.recordCollectionCadence && (
            <p className="mt-1 text-[11px] text-slate-500">
              Your record collection cadence: <span className="font-semibold text-slate-600">{deadline.recordCollectionCadence}</span>
              <span className="text-slate-400"> (the statutory due date does not move)</span>
            </p>
          )}

          {deadline.isRecurring && deadline.nextOccurrenceDate && (
            <p className="mt-0.5 text-[11px] text-slate-500">
              Next cycle: {formatDate(deadline.nextOccurrenceDate)}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-900/[0.06] pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
        <StatusBadge status={deadline.status} size="sm" />
        <div className="flex items-center gap-1">
          {onViewEvidence && (
            <button
              type="button"
              onClick={() => onViewEvidence(deadline)}
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-900/[0.05] hover:text-indigo-600"
              aria-label={`Why does ${deadline.title} apply?`}
              title="Why? View the basis"
            >
              <HelpCircle size={16} />
            </button>
          )}
          {!isNotApplicable && (
            <button
              type="button"
              onClick={() => onSelect(deadline)}
              className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              <span>Open procedure</span>
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
