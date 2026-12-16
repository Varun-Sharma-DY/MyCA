import React from 'react';
import { Check } from 'lucide-react';

/** Shared field styling for the onboarding wizard (ink surface). */
export const ONB_LABEL = 'mb-1.5 block text-xs font-semibold text-slate-200';
export const ONB_INPUT =
  'w-full h-11 rounded-xl border border-white/10 bg-slate-950/50 px-3.5 text-[13px] text-white placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3)] transition-[border-color,background-color] hover:border-white/20 focus:bg-slate-950/70 disabled:cursor-not-allowed disabled:opacity-50';
export const ONB_HELP = 'mt-1.5 block text-[11.5px] text-slate-400';

/**
 * Live length feedback for fixed-length identifiers (PAN 10, GSTIN 15),
 * using the same rule the wizard validates against on Continue.
 */
export const LengthHint: React.FC<{ value: string; length: number; label: string; id?: string }> = ({ value, length, label, id }) => {
  const n = value.trim().length;
  const ok = n === length;
  const over = n > length;
  return (
    <span id={id} className={`mt-1.5 flex items-center gap-1.5 text-[11.5px] transition-colors ${ok ? 'text-teal-300' : over ? 'text-rose-300' : 'text-slate-400'}`} aria-live="polite">
      <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${ok ? 'bg-teal-400 text-slate-950' : 'ring-1 ring-slate-500'}`} aria-hidden="true">
        {ok && <Check size={10} strokeWidth={3.5} />}
      </span>
      <span>{label}</span>
      <span className="ml-auto font-mono tabular-nums">{n}/{length}</span>
    </span>
  );
};
