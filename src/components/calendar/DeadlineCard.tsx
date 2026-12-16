import React from 'react';
import { CalendarDeadline } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { ArrowRight, HelpCircle, Repeat } from 'lucide-react';

interface DeadlineCardProps {
  deadline: CalendarDeadline;
  onSelect: (deadline: CalendarDeadline) => void;
  onViewEvidence?: (deadline: CalendarDeadline) => void;
}

export const DeadlineCard: React.FC<DeadlineCardProps> = ({ deadline, onSelect, onViewEvidence }) => {
  const isOverdue = deadline.status === 'OVERDUE';
  const isDueSoon = deadline.status === 'DUE_SOON';
  const isNotApplicable = deadline.status === 'NOT_APPLICABLE';

  return (
    <div
      className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        isOverdue
          ? 'bg-rose-50/40 border-rose-200 hover:border-rose-300'
          : isDueSoon
          ? 'bg-amber-50/40 border-amber-200 hover:border-amber-300'
          : isNotApplicable
          ? 'bg-slate-50/60 border-slate-200 opacity-90'
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`}
    >
      <div
        onClick={() => !isNotApplicable && onSelect(deadline)}
        className={`flex items-start gap-3 min-w-0 ${isNotApplicable ? '' : 'cursor-pointer'}`}
      >
        <div className="w-12 h-12 rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-slate-500 uppercase leading-none">
            {new Date(deadline.dueDate).toLocaleDateString('en-IN', { month: 'short' })}
          </span>
          <span className="text-base font-bold text-slate-900 leading-none mt-1">
            {new Date(deadline.dueDate).getDate()}
          </span>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-mono text-xs font-bold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
              {deadline.code}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 uppercase">
              {deadline.category} • {deadline.frequency}
            </span>
            {deadline.isRecurring && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400" title="Recurring obligation">
                <Repeat size={10} />
                <span>Recurring</span>
              </span>
            )}
            {deadline.hasGovernmentExtension && (
              <span className="text-[10px] font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full border border-blue-200">
                Extension Granted
              </span>
            )}
          </div>

          <h4 className="text-xs sm:text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors">
            {deadline.title}
          </h4>

          <p className="text-[11px] text-slate-500 mt-0.5">
            Statutory due date fixed by: {deadline.statutoryAuthority}
          </p>

          {!isNotApplicable && (
            <p className="text-[11px] mt-0.5">
              {isOverdue ? (
                <span className="text-rose-700 font-bold">{Math.abs(deadline.daysRemaining)} days overdue</span>
              ) : (
                <span className={deadline.daysRemaining <= 5 ? 'text-amber-800 font-bold' : 'text-slate-500'}>
                  Due in {deadline.daysRemaining} days
                </span>
              )}
            </p>
          )}

          {deadline.recordCollectionCadence && (
            <p className="text-[10px] text-slate-400 mt-1">
              Your record collection cadence: <span className="text-slate-500 font-medium">{deadline.recordCollectionCadence}</span>
              <span className="text-slate-300"> (statutory due date is fixed and does not move)</span>
            </p>
          )}

          {deadline.isRecurring && deadline.nextOccurrenceDate && (
            <p className="text-[10px] text-slate-400 mt-0.5">
              Next cycle: {new Date(deadline.nextOccurrenceDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        <StatusBadge status={deadline.status} size="sm" />
        {onViewEvidence && (
          <button
            type="button"
            onClick={() => onViewEvidence(deadline)}
            className="text-slate-400 hover:text-indigo-600 transition-colors"
            aria-label={`View basis for ${deadline.title}`}
            title="Why? / View basis"
          >
            <HelpCircle size={15} />
          </button>
        )}
        {!isNotApplicable && (
          <button
            type="button"
            onClick={() => onSelect(deadline)}
            className="text-xs text-indigo-600 font-semibold inline-flex items-center gap-1 hover:translate-x-0.5 transition-transform"
          >
            <span>Open Procedure</span>
            <ArrowRight size={12} />
          </button>
        )}
      </div>
    </div>
  );
};
