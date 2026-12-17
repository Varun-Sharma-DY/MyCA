import React from 'react';
import { ArrowRight, AlertCircle, Calendar, Building, HelpCircle, Repeat, FileQuestion, CheckCircle2 } from 'lucide-react';
import { ComplianceItem } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { SourceReference } from '../common/SourceReference';
import { Button } from '../ui/Button';
import { formatDate, formatDueRelative, formatFrequency } from '../../utils/dates';
import { formatCode } from '../../utils/labels';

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
  const isCompleted = item.status === 'COMPLETED';
  const isNeedsInfo = item.status === 'NEEDS_INFO';
  const isNotApplicable = item.status === 'NOT_APPLICABLE';

  return (
    <article
      className={`glass relative flex w-full flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5 ${isNotApplicable ? 'opacity-90' : ''}`}
      id={`compliance-card-${item.id}`}
      aria-labelledby={`compliance-card-title-${item.id}`}
    >
      <div>
        {/* Top row */}
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-900/[0.06] px-1.5 py-0.5 font-mono text-xs font-bold text-slate-800">
              {item.code}
            </span>
            <span className="text-xs font-medium text-slate-500">
              {formatCode(item.category)} · {formatFrequency(item.frequency)}
            </span>
            {item.isRecurring && !isNotApplicable && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500" title="Recurring obligation">
                <Repeat size={11} aria-hidden="true" />
                <span>Recurring</span>
              </span>
            )}
          </div>
          <StatusBadge status={item.status} size="sm" />
        </div>

        {/* Title */}
        <h3 id={`compliance-card-title-${item.id}`} className="mb-2 text-[15px] font-bold leading-snug text-slate-900 sm:text-base">
          {item.name}
        </h3>

        {/* Why this applies / why not */}
        <div className="mb-3.5 flex items-start justify-between gap-2 rounded-xl bg-slate-900/[0.035] p-3 text-xs">
          <div className="min-w-0">
            <div className="mb-0.5 flex items-center gap-1.5 font-semibold text-slate-700">
              <Building size={12} className="shrink-0 text-indigo-600" aria-hidden="true" />
              <span>{isNotApplicable ? 'Why this does not apply' : 'Why this applies'}</span>
            </div>
            <p className="text-[12px] leading-relaxed text-slate-600">
              {isNotApplicable ? (item.notApplicableReason || item.reasonApplicable) : item.reasonApplicable}
            </p>
          </div>
          {onViewEvidence && (
            <button
              type="button"
              onClick={() => onViewEvidence(item)}
              className="-m-1 shrink-0 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white hover:text-indigo-600"
              aria-label={`View the basis for ${item.name}`}
              title="View basis"
            >
              <HelpCircle size={16} />
            </button>
          )}
        </div>

        {/* Missing information */}
        {isNeedsInfo && item.missingInfoFields && item.missingInfoFields.length > 0 && (
          <div className="mb-3.5 rounded-xl bg-violet-50 p-3 text-xs ring-1 ring-violet-200/80">
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-violet-900">
              <FileQuestion size={12} className="shrink-0" aria-hidden="true" />
              <span>Missing before this can be scoped</span>
            </div>
            <ul className="space-y-0.5">
              {item.missingInfoFields.map((f, idx) => (
                <li key={idx} className="text-[12px] leading-relaxed text-violet-950">• {f}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Due date */}
        {!isNotApplicable && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-slate-900/[0.06] pb-3 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="text-slate-400" aria-hidden="true" />
              <span>
                Due <time dateTime={item.dueDate} className="font-semibold text-slate-900">{formatDate(item.dueDate)}</time>
              </span>
            </div>

            <div className="text-[12px] font-medium">
              {isCompleted ? (
                <span className="inline-flex items-center gap-1 font-semibold text-teal-800">
                  <CheckCircle2 size={12} aria-hidden="true" />
                  Recorded complete {item.filedAt ? formatDate(item.filedAt) : ''}
                </span>
              ) : isOverdue ? (
                <span className="flex items-center gap-1 font-bold text-rose-700">
                  <AlertCircle size={12} aria-hidden="true" />
                  {formatDueRelative(item.daysRemaining)}
                </span>
              ) : isNeedsInfo ? (
                <span className="font-semibold text-violet-800">Awaiting information</span>
              ) : (
                <span className={item.daysRemaining <= 5 ? 'font-bold text-amber-800' : 'text-slate-600'}>
                  {formatDueRelative(item.daysRemaining)}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Record collection cadence (distinct from statutory frequency) */}
        {item.recordCollectionCadence && !isNotApplicable && (
          <p className="-mt-1.5 mb-3 text-[11px] text-slate-500">
            Your record collection cadence: <span className="font-semibold text-slate-600">{item.recordCollectionCadence}</span>
          </p>
        )}

        {/* Required information */}
        {!isNotApplicable && item.requiredInformation.length > 0 && (
          <div className="mb-4 space-y-1.5">
            <span className="block text-xs font-semibold text-slate-500">
              Required information
            </span>
            <div className="flex flex-wrap gap-1.5">
              {item.requiredInformation.slice(0, 3).map((info, idx) => (
                <span key={idx} className="max-w-full truncate rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-900/[0.07]">
                  {info}
                </span>
              ))}
              {item.requiredInformation.length > 3 && (
                <span className="px-1 text-[11px] font-semibold text-slate-500">
                  +{item.requiredInformation.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 border-t border-slate-900/[0.06] pt-3">
        <SourceReference source={item.officialSource} compact />

        {isNotApplicable ? (
          <span className="text-xs font-semibold text-slate-500">No action needed</span>
        ) : isNeedsInfo && onProvideInfo ? (
          <Button
            size="sm"
            variant="secondary"
            trailingIcon={<ArrowRight size={13} aria-hidden="true" />}
            onClick={() => onProvideInfo(item)}
          >
            Provide information
          </Button>
        ) : (
          <Button
            size="sm"
            variant={isCompleted ? 'ghost' : 'secondary'}
            trailingIcon={<ArrowRight size={13} aria-hidden="true" />}
            onClick={() => onOpenWorkflow(item)}
            aria-label={`${isCompleted ? 'View the stored record for' : 'Open the guided procedure for'} ${item.name}`}
          >
            {isCompleted ? 'View record' : 'View procedure'}
          </Button>
        )}
      </div>
    </article>
  );
};
