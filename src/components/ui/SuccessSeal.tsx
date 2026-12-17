import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface Props {
  title: string;
  children?: React.ReactNode;
  /** row: seal beside the text (inside cards); center: seal above the text (done screens). */
  layout?: 'row' | 'center';
  className?: string;
}

/**
 * The one "it's done" moment, used wherever an operation has finished: a
 * teal disc springs in, its check draws itself, then the title and the text
 * follow. Use it only after the work has really succeeded.
 */
export const SuccessSeal: React.FC<Props> = ({ title, children, layout = 'row', className = '' }) => {
  const reduce = useReducedMotion();
  const center = layout === 'center';
  const rise = (i: number) => (reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
    : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.18, ease: [0.23, 1, 0.32, 1] as [number, number, number, number], delay: 0.22 + i * 0.06 } });

  return (
    <div className={`${center ? 'flex flex-col items-center text-center' : 'flex items-start gap-3 text-left'} ${className}`} role="status">
      <motion.span
        initial={reduce ? { opacity: 0 } : { scale: 0.6, opacity: 0 }}
        animate={reduce ? { opacity: 1 } : { scale: 1, opacity: 1 }}
        transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 420, damping: 24 }}
        className={`flex shrink-0 items-center justify-center rounded-full bg-teal-500 text-white shadow-[0_8px_20px_-8px_oklch(0.66_0.13_178/0.9)] ${center ? 'mb-3 h-12 w-12' : 'h-9 w-9'}`}
      >
        <svg width={center ? 22 : 18} height={center ? 22 : 18} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1], delay: 0.12 }}
          />
        </svg>
      </motion.span>
      <div className="min-w-0">
        <motion.p {...rise(0)} className="text-sm font-bold text-slate-900">{title}</motion.p>
        {children && <motion.div {...rise(1)} className="mt-1 text-xs leading-relaxed text-slate-600">{children}</motion.div>}
      </div>
    </div>
  );
};
