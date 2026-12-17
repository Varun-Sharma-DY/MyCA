import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { ICON_SWAP, SPRING } from './motionTokens';

interface StepProgressProps {
  steps: string[];
  /** 0-based index of the current step. */
  current: number;
  tone?: 'light' | 'ink';
  /** Lets users jump back to a completed step. Upcoming steps are never clickable. */
  onSelectStep?: (index: number) => void;
  /** Hide step names below this breakpoint and show only "Step x of n". */
  compact?: boolean;
  className?: string;
}

/**
 * Multi-step progress: completed steps carry a check, the current step is
 * ringed and named, upcoming steps are quiet. The bar between steps fills as
 * the user advances, so the remaining work is always visible.
 */
export const StepProgress: React.FC<StepProgressProps> = ({ steps, current, tone = 'light', onSelectStep, compact = false, className = '' }) => {
  const ink = tone === 'ink';
  const total = steps.length;
  const pct = total > 1 ? current / (total - 1) : 1;

  return (
    <nav aria-label="Progress" className={className}>
      <div className="mb-2.5 flex items-baseline justify-between gap-3">
        <p className={`text-xs font-bold ${ink ? 'text-white' : 'text-slate-900'}`}>
          <span className={ink ? 'text-teal-300' : 'text-indigo-700'}>Step {current + 1} of {total}</span>
          <span className={`mx-1.5 ${ink ? 'text-slate-500' : 'text-slate-300'}`} aria-hidden="true">/</span>
          <span>{steps[current]}</span>
        </p>
        <p className={`hidden sm:block text-[11px] font-medium tabular-nums ${ink ? 'text-slate-400' : 'text-slate-500'}`}>
          {total - current - 1 === 0 ? 'Final step' : `${total - current - 1} step${total - current - 1 === 1 ? '' : 's'} remaining`}
        </p>
      </div>

      <ol className="relative flex items-center justify-between">
        {/* Track and animated fill */}
        <span aria-hidden="true" className={`absolute left-3 right-3 top-1/2 h-[3px] -translate-y-1/2 rounded-full ${ink ? 'bg-white/10' : 'bg-slate-900/[0.08]'}`} />
        <motion.span
          aria-hidden="true"
          className={`absolute left-3 right-3 top-1/2 h-[3px] -translate-y-1/2 origin-left rounded-full ${ink ? 'bg-gradient-to-r from-indigo-400 to-teal-300' : 'bg-gradient-to-r from-indigo-600 to-indigo-500'}`}
          initial={false}
          animate={{ scaleX: pct }}
          transition={SPRING.trailing}
        />
        {steps.map((label, i) => {
          const done = i < current;
          const active = i === current;
          const clickable = !!onSelectStep && done;
          const dot = (
            <span
              className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold tabular-nums transition-[background-color,box-shadow,color] duration-200 ${
                done
                  ? ink ? 'bg-teal-400 text-slate-950' : 'bg-indigo-600 text-white'
                  : active
                  ? ink ? 'bg-slate-950 text-white ring-2 ring-teal-300 ring-offset-2 ring-offset-slate-900' : 'bg-white text-indigo-700 ring-2 ring-indigo-600 ring-offset-2 ring-offset-white'
                  : ink ? 'bg-slate-800 text-slate-400 ring-1 ring-white/10' : 'bg-white text-slate-400 ring-1 ring-slate-300'
              }`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {done ? (
                  <motion.svg key="done" width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...ICON_SWAP}>
                    <motion.path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1], delay: 0.05 }} />
                  </motion.svg>
                ) : (
                  <motion.span key="number" {...ICON_SWAP}>{i + 1}</motion.span>
                )}
              </AnimatePresence>
            </span>
          );
          return (
            <li key={label} className="relative flex flex-col items-center">
              {clickable ? (
                <button
                  type="button"
                  onClick={() => onSelectStep!(i)}
                  className="rounded-full"
                  aria-label={`Go back to step ${i + 1}: ${label} (completed)`}
                >
                  {dot}
                </button>
              ) : (
                <span aria-current={active ? 'step' : undefined} aria-label={`Step ${i + 1}: ${label}${done ? ' (completed)' : active ? ' (current)' : ''}`}>
                  {dot}
                </span>
              )}
              {!compact && (
                <span
                  className={`absolute top-8 hidden w-24 text-[10.5px] font-semibold leading-tight lg:block ${
                    i === 0 ? 'left-0 text-left' : i === total - 1 ? 'right-0 text-right' : 'left-1/2 -translate-x-1/2 text-center'
                  } ${
                    active ? (ink ? 'text-white' : 'text-slate-900') : ink ? 'text-slate-500' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                >
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!compact && <div className="hidden lg:block h-8" aria-hidden="true" />}
    </nav>
  );
};
