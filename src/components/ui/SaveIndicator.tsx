import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertTriangle, Check, Loader2 } from 'lucide-react';

export type SaveState = 'idle' | 'saving' | 'saved' | 'error';

/**
 * The one "Saving… → Saved" indicator. The icon morphs (spinner → drawn
 * check) and the label cross-fades; the caller returns it to idle a couple
 * of seconds after saving. Errors stay until the next attempt.
 */
export const SaveIndicator: React.FC<{ state: SaveState; error?: string | null; className?: string }> = ({ state, error, className = '' }) => {
  const reduce = useReducedMotion();
  const swap = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 3, filter: 'blur(2px)' },
        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, y: -3, filter: 'blur(2px)' }
      };
  return (
    <span aria-live="polite" className={`inline-flex min-h-5 items-center text-xs font-semibold ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {state === 'saving' && (
          <motion.span key="saving" {...swap} transition={{ duration: 0.17 }} className="inline-flex items-center gap-1.5 text-slate-500">
            <Loader2 size={13} className="animate-spin" aria-hidden="true" /> Saving…
          </motion.span>
        )}
        {state === 'saved' && (
          <motion.span key="saved" {...swap} transition={{ duration: 0.17 }} className="inline-flex items-center gap-1.5 text-teal-800">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-500 text-white">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <motion.path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.22, delay: 0.05 }} />
              </svg>
            </span>
            Saved
          </motion.span>
        )}
        {state === 'error' && (
          <motion.span key="error" {...swap} transition={{ duration: 0.17 }} role="alert" className="inline-flex items-center gap-1 text-rose-700">
            <AlertTriangle size={12} aria-hidden="true" /> {error || 'Could not save.'}
          </motion.span>
        )}
      </AnimatePresence>
      {state === 'idle' && <Check size={0} className="hidden" aria-hidden="true" />}
    </span>
  );
};
