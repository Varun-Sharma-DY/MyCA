import React from 'react';
import { Sparkles, ShieldAlert } from 'lucide-react';
import type { NoticeExplanation } from '../../types';
import { TierBadge } from '../common/TierBadge';
import { buttonClasses } from '../ui/Button';

const LEVEL: Record<NoticeExplanation['professional']['level'], { label: string; className: string }> = {
  OPTIONAL: { label: 'Often manageable yourself', className: 'bg-slate-100 text-slate-700 border-slate-200' },
  RECOMMENDED: { label: 'Professional review recommended', className: 'bg-amber-50 text-amber-900 border-amber-300' },
  STRONGLY_RECOMMENDED: { label: 'Professional help strongly recommended', className: 'bg-rose-50 text-rose-800 border-rose-300' }
};

/**
 * MyCA's explanation, visibly separate from the notice itself. It carries the AI-interpretation
 * label (lowest trust tier) and a standing statement that it is not legal or professional advice.
 */
export const NoticeExplanationPanel: React.FC<{ explanation: NoticeExplanation; onGetHelp?: () => void }> = ({ explanation: x, onGetHelp }) => {
  const level = LEVEL[x.professional.level];
  return (
    <section className="rounded-xl border border-violet-200 bg-violet-50/40 p-4 space-y-3 text-xs" aria-label="MyCA explanation of this notice" id="notice-explanation">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h4 className="flex items-center gap-1.5 font-bold text-violet-950 text-sm"><Sparkles size={14} className="text-violet-600" /> MyCA's explanation</h4>
        <TierBadge tier="AI_INTERPRETATION" withRank />
      </div>

      <p className="p-2.5 rounded-lg bg-white border border-violet-200 text-violet-950 leading-relaxed flex gap-2">
        <ShieldAlert size={14} className="shrink-0 mt-0.5 text-violet-600" />
        <span><strong>An explanation, not advice.</strong> {x.disclaimer}</span>
      </p>

      {x.generatedFrom === 'GENERAL_GUIDANCE_ONLY' && (
        <p className="text-[11px] text-slate-600">No verified knowledge-base entry matched this notice, so only general guidance for this type of notice is shown.</p>
      )}

      {x.sections.map(s => (
        <div key={s.heading} className="space-y-1">
          <h5 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{s.heading}</h5>
          <ul className="list-disc pl-4 space-y-1 text-slate-800 leading-relaxed">{s.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
      ))}

      {x.factsUsed.length > 0 && (
        <div className="space-y-1">
          <h5 className="text-[11px] font-bold uppercase tracking-wide text-slate-500">What MyCA used from your records</h5>
          <ul className="list-disc pl-4 space-y-1 text-slate-700">{x.factsUsed.map((p, i) => <li key={i}>{p}</li>)}</ul>
        </div>
      )}

      {x.sources.length > 0 && (
        <p className="text-[11px] text-slate-500">Knowledge used: {x.sources.map(s => `${s.topic} (${s.acts.join('; ')})`).join(' · ')}</p>
      )}

      <div className={`p-3 rounded-lg border ${level.className} space-y-1`}>
        <p className="font-bold">{level.label}</p>
        <ul className="list-disc pl-4 space-y-0.5">{x.professional.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
        {onGetHelp && (
          <button type="button" onClick={onGetHelp} className={buttonClasses('secondary', 'sm', 'mt-1.5')}>Get Professional Assistance</button>
        )}
      </div>
    </section>
  );
};
