import React from 'react';
import { Landmark, Database, FileText, UserRound, Sparkles } from 'lucide-react';
import type { SourceTier } from '../../types';
import { SOURCE_TIERS, tierMeta } from '../../services/trustHierarchy';

const STYLE: Record<SourceTier, { className: string; icon: React.ElementType }> = {
  OFFICIAL: { className: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: Landmark },
  ACCOUNTING: { className: 'bg-sky-50 text-sky-800 border-sky-200', icon: Database },
  UPLOADED_RECORD: { className: 'bg-indigo-50 text-indigo-800 border-indigo-200', icon: FileText },
  USER_ENTERED: { className: 'bg-slate-100 text-slate-700 border-slate-200', icon: UserRound },
  AI_INTERPRETATION: { className: 'bg-violet-50 text-violet-800 border-violet-200', icon: Sparkles }
};

/** Shows where a piece of information sits in MyCA's source hierarchy (1 = most authoritative). */
export const TierBadge: React.FC<{ tier: SourceTier; className?: string; withRank?: boolean }> = ({ tier, className = '', withRank = false }) => {
  const meta = tierMeta(tier);
  const { className: color, icon: Icon } = STYLE[tier];
  return (
    <span
      title={`${meta.label}. ${meta.description}`}
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-semibold whitespace-nowrap ${color} ${className}`}
    >
      <Icon size={10} aria-hidden="true" />
      <span>{withRank ? `${meta.rank}. ` : ''}{meta.short}</span>
    </span>
  );
};

/** One-line key for the five tiers, in order of trust. */
export const TierLegend: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 ${className}`}>
    <span className="font-semibold uppercase tracking-wide mr-1">Trust order:</span>
    {SOURCE_TIERS.map((t, i) => (
      <React.Fragment key={t.tier}>
        {i > 0 && <span aria-hidden="true">›</span>}
        <TierBadge tier={t.tier} />
      </React.Fragment>
    ))}
  </div>
);
