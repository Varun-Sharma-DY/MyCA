import React from 'react';
import { AlertTriangle, ArrowRight, HelpCircle, Info, ShieldCheck } from 'lucide-react';
import { DataGap } from '../../types/completeness';
import { impactLabel, categoriesLabel } from '../../services/complianceEngine';
import { Button } from '../ui/Button';

interface DataCompletenessPanelProps {
  gaps: DataGap[];
  onProvideInformation: () => void;
  onViewBasis?: (gap: DataGap) => void;
  /** Compact mode drops the section wrapper for embedding inside another card (e.g. Business Profile). */
  compact?: boolean;
}

const impactStyles: Record<DataGap['impact'], string> = {
  BLOCKS_APPLICABILITY: 'bg-rose-50 text-rose-800 ring-rose-200',
  BLOCKS_FILING: 'bg-amber-50 text-amber-900 ring-amber-200',
  IMPROVES_ACCURACY: 'bg-slate-100 text-slate-700 ring-slate-200'
};

/**
 * Continuously-surfaced list of missing business/profile information,
 * with exactly what's missing, why it's needed, and what it affects —
 * plus a direct path to fill it in without restarting onboarding.
 */
export const DataCompletenessPanel: React.FC<DataCompletenessPanelProps> = ({
  gaps,
  onProvideInformation,
  onViewBasis,
  compact = false
}) => {
  if (gaps.length === 0) {
    return compact ? null : (
      <div className="glass flex items-center gap-2.5 rounded-2xl p-4 text-sm text-teal-900">
        <ShieldCheck size={17} className="shrink-0 text-teal-600" aria-hidden="true" />
        <span>No missing information is currently blocking your compliance obligations.</span>
      </div>
    );
  }

  const blocking = gaps.filter(g => g.impact !== 'IMPROVES_ACCURACY');
  const cosmetic = gaps.filter(g => g.impact === 'IMPROVES_ACCURACY');

  return (
    <section
      aria-label="Missing information"
      className={compact ? 'space-y-2.5' : 'glass relative space-y-4 overflow-hidden rounded-2xl p-5 sm:p-6 before:absolute before:inset-y-4 before:left-0 before:w-[3px] before:rounded-r-full before:bg-amber-400'}
    >
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
              <AlertTriangle size={17} aria-hidden="true" />
            </span>
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
                Missing information
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold tabular-nums text-amber-900">{gaps.length}</span>
              </h2>
              <p className="text-xs text-slate-500">MyCA needs these details before it can confirm what applies or prepare a filing.</p>
            </div>
          </div>
          <Button size="sm" variant="soft" trailingIcon={<ArrowRight size={13} aria-hidden="true" />} onClick={onProvideInformation}>
            Provide Information
          </Button>
        </div>
      )}

      <ul className="grid gap-2.5 sm:grid-cols-2">
        {[...blocking, ...cosmetic].map(gap => (
          <li key={gap.id} className="rounded-xl bg-white/70 p-3.5 ring-1 ring-slate-900/[0.07]">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-bold text-slate-900">{gap.fieldLabel}</span>
                  <span className={`rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ring-1 ${impactStyles[gap.impact]}`}>
                    {impactLabel(gap.impact)}
                  </span>
                </div>
                <p className="text-[12px] leading-relaxed text-slate-600">{gap.reason}</p>
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  Affects: {categoriesLabel(gap.affectedCategories)}
                </p>
              </div>
              {onViewBasis && (
                <button
                  type="button"
                  onClick={() => onViewBasis(gap)}
                  className="-m-1 shrink-0 rounded-lg p-1 text-slate-400 transition-colors hover:bg-white hover:text-indigo-600"
                  aria-label={`Why is ${gap.fieldLabel} needed?`}
                  title="Why is this needed?"
                >
                  <HelpCircle size={16} />
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>

      {compact && (
        <button
          type="button"
          onClick={onProvideInformation}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
        >
          <Info size={12} aria-hidden="true" />
          <span>Provide this information</span>
          <ArrowRight size={11} aria-hidden="true" />
        </button>
      )}
    </section>
  );
};
