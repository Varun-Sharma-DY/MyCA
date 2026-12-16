import React from 'react';
import { ArrowRight, AlertCircle, Calendar, Building, HelpCircle, Repeat, FileQuestion } from 'lucide-react';
import { ComplianceItem } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { SourceReference } from '../common/SourceReference';

interface ComplianceCardProps {
  item: ComplianceItem;
  onOpenWorkflow: (item: ComplianceItem) => void;
  /** Opens the "Why does this apply?" evidence view for this item. */
  onViewEvidence?: (item: ComplianceItem) => void;
  /** For NEEDS_INFO items — sends the user to fill in the missing profile fields. */
  onProvideInfo?: (item: ComplianceItem) => void;
}

export const ComplianceCard: React.FC<ComplianceCardProps> = ({ item, onOpenWorkflow, onViewEvidence, onProvideInfo }) => {
  const isOverdue = item.status === 'OVERDUE';
  const isDueSoon = item.status === 'DUE_SOON';
  const isCompleted = item.status === 'COMPLETED';
  const isNeedsInfo = item.status === 'NEEDS_INFO';
  const isNotApplicable = item.status === 'NOT_APPLICABLE';

  const borderColor = isOverdue
    ? 'border-rose-200 hover:border-rose-300 bg-rose-50/20'
    : isDueSoon
    ? 'border-amber-200 hover:border-amber-300 bg-amber-50/20'
    : isCompleted
    ? 'border-emerald-200 bg-white'
    : isNeedsInfo
    ? 'border-violet-200 hover:border-violet-300 bg-violet-50/20'
    : isNotApplicable
    ? 'border-slate-200 bg-slate-50/40 opacity-90'
    : 'border-slate-200 hover:border-slate-300 bg-white';

  return (
    <div
      className={`rounded-xl border p-4 sm:p-5 transition-all shadow-xs flex flex-col justify-between ${borderColor}`}
      id={`compliance-card-${item.id}`}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              {item.code}
            </span>
            <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500">
              {item.category} • {item.frequency}
            </span>
            {item.isRecurring && !isNotApplicable && (
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400" title="Recurring obligation">
                <Repeat size={10} />
                <span>Recurring</span>
              </span>
            )}
          </div>
          <StatusBadge status={item.status} size="sm" />
        </div>

        {/* Title */}
        <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1.5 leading-snug">
          {item.name}
        </h3>

        {/* Why this applies / why not applicable */}
        <div className={`mb-3.5 p-2.5 rounded-lg border text-xs flex items-start justify-between gap-2 ${
          isNotApplicable ? 'bg-slate-100/70 border-slate-200' : 'bg-slate-50 border-slate-150'
        }`}>
          <div className="min-w-0">
            <div className="flex items-center gap-1 font-semibold text-slate-700 mb-0.5">
              <Building size={12} className="text-indigo-600 shrink-0" />
              <span>{isNotApplicable ? 'Why this does not apply:' : 'Why this applies:'}</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              {isNotApplicable ? (item.notApplicableReason || item.reasonApplicable) : item.reasonApplicable}
            </p>
          </div>
          {onViewEvidence && (
            <button
              type="button"
              onClick={() => onViewEvidence(item)}
              className="shrink-0 text-slate-400 hover:text-indigo-600 transition-colors"
              aria-label={`View basis for ${item.name}`}
              title="View basis"
            >
              <HelpCircle size={15} />
            </button>
          )}
        </div>

        {/* Missing information notice */}
        {isNeedsInfo && item.missingInfoFields && item.missingInfoFields.length > 0 && (
          <div className="mb-3.5 p-2.5 rounded-lg bg-violet-50 border border-violet-200 text-xs">
            <div className="flex items-center gap-1 font-semibold text-violet-800 mb-1">
              <FileQuestion size={12} className="shrink-0" />
              <span>Missing before this can be scoped:</span>
            </div>
            <ul className="space-y-0.5">
              {item.missingInfoFields.map((f, idx) => (
                <li key={idx} className="text-violet-900 text-[11px] leading-relaxed">• {f}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Due Date & Deadlines */}
        {!isNotApplicable && (
          <div className="flex items-center justify-between text-xs text-slate-600 mb-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="text-slate-400" />
              <span>
                Due: <strong className="text-slate-900 font-semibold">{item.dueDate}</strong>
              </span>
            </div>

            <div className="font-medium text-[11px]">
              {isCompleted ? (
                <span className="text-emerald-700 font-semibold">Recorded complete: {item.filedAt ? new Date(item.filedAt).toLocaleDateString('en-IN') : 'Completed'}</span>
              ) : isOverdue ? (
                <span className="text-rose-700 font-bold flex items-center gap-1">
                  <AlertCircle size={12} />
                  {Math.abs(item.daysRemaining)} days overdue
                </span>
              ) : isNeedsInfo ? (
                <span className="text-violet-700 font-semibold">Awaiting information</span>
              ) : (
                <span className={item.daysRemaining <= 5 ? 'text-amber-800 font-bold' : 'text-slate-600'}>
                  Due in {item.daysRemaining} days
                </span>
              )}
            </div>
          </div>
        )}

        {/* Record collection cadence (distinct from statutory frequency) */}
        {item.recordCollectionCadence && !isNotApplicable && (
          <p className="text-[10px] text-slate-400 mb-3 -mt-1.5">
            Your record collection cadence: <span className="text-slate-500 font-medium">{item.recordCollectionCadence}</span>
          </p>
        )}

        {/* Required Info checklist snippet */}
        {!isNotApplicable && item.requiredInformation.length > 0 && (
          <div className="space-y-1 mb-4">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide block">
              Required Information:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.requiredInformation.slice(0, 3).map((info, idx) => (
                <span
                  key={idx}
                  className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium max-w-full truncate"
                >
                  {info}
                </span>
              ))}
              {item.requiredInformation.length > 3 && (
                <span className="text-[10px] text-slate-400 font-medium px-1">
                  +{item.requiredInformation.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
        <SourceReference source={item.officialSource} compact />

        {isNotApplicable ? (
          <span className="text-xs font-semibold text-slate-400">No action needed</span>
        ) : isNeedsInfo && onProvideInfo ? (
          <button
            type="button"
            onClick={() => onProvideInfo(item)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-700 text-white shadow-2xs transition-all focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <span>Provide Information</span>
            <ArrowRight size={13} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpenWorkflow(item)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all focus:outline-none focus:ring-2 ${
              isCompleted
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 focus:ring-slate-400'
                : isOverdue
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-2xs focus:ring-rose-500'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs focus:ring-indigo-500'
            }`}
            aria-label={`Open guided workflow for ${item.name}`}
          >
            <span>{isCompleted ? 'View Record' : 'View Procedure'}</span>
            <ArrowRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
};
