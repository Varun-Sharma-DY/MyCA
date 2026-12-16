import React from 'react';
import { AlertTriangle, ArrowRight, HelpCircle, Info, ShieldAlert } from 'lucide-react';
import { DataGap } from '../../types/completeness';
import { impactLabel, categoriesLabel } from '../../services/complianceEngine';

interface DataCompletenessPanelProps {
  gaps: DataGap[];
  onProvideInformation: () => void;
  onViewBasis?: (gap: DataGap) => void;
  /** Compact mode drops the section wrapper for embedding inside another card (e.g. Business Profile). */
  compact?: boolean;
}

const impactStyles: Record<DataGap['impact'], string> = {
  BLOCKS_APPLICABILITY: 'bg-rose-50 text-rose-700 border-rose-200',
  BLOCKS_FILING: 'bg-amber-50 text-amber-800 border-amber-200',
  IMPROVES_ACCURACY: 'bg-slate-100 text-slate-600 border-slate-200'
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
      <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center gap-2.5 text-xs text-emerald-800">
        <ShieldAlert size={16} className="text-emerald-600 shrink-0" />
        <span>No missing information is currently blocking your compliance obligations.</span>
      </div>
    );
  }

  const blocking = gaps.filter(g => g.impact !== 'IMPROVES_ACCURACY');
  const cosmetic = gaps.filter(g => g.impact === 'IMPROVES_ACCURACY');

  return (
    <div className={compact ? 'space-y-2.5' : 'bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-2xs space-y-3'}>
      {!compact && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle size={15} className="text-amber-600" />
            <h3 className="text-sm font-bold text-slate-900">Missing Information</h3>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-amber-100 text-amber-800 rounded">
              {gaps.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onProvideInformation}
            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
          >
            <span>Provide Information</span>
            <ArrowRight size={11} />
          </button>
        </div>
      )}

      <div className="space-y-2">
        {[...blocking, ...cosmetic].map(gap => (
          <div key={gap.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/60">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                  <span className="text-xs font-bold text-slate-900">{gap.fieldLabel}</span>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded border ${impactStyles[gap.impact]}`}>
                    {impactLabel(gap.impact)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">{gap.reason}</p>
                <p className="text-[10px] text-slate-400 mt-1">
                  Affects: {categoriesLabel(gap.affectedCategories)}
                </p>
              </div>
              {onViewBasis && (
                <button
                  type="button"
                  onClick={() => onViewBasis(gap)}
                  className="shrink-0 text-slate-400 hover:text-indigo-600 transition-colors"
                  aria-label={`Why is ${gap.fieldLabel} needed?`}
                  title="Why is this needed?"
                >
                  <HelpCircle size={15} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {compact && (
        <button
          type="button"
          onClick={onProvideInformation}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
        >
          <Info size={12} />
          <span>Provide this information</span>
          <ArrowRight size={11} />
        </button>
      )}
    </div>
  );
};
