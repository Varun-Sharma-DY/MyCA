import React, { useContext, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageVisitContext } from './PageVisit';

interface Props {
  value: number | string;
  className?: string;
  /** Roll the digits in when first shown (on the first visit to a page). Default true. */
  rollIn?: boolean;
  /** Seconds to wait before the first roll, e.g. to let the page settle. */
  delay?: number;
}

/**
 * A figure whose digits roll into place: each digit rises in from below
 * when the figure first appears, and when the value changes the old digit
 * rolls up and away as the new one rolls in. Only characters that changed
 * move. Screen readers get the plain value; reduced motion shows it at once.
 */
export const RollingNumber: React.FC<Props> = ({ value, className = '', rollIn = true, delay = 0.12 }) => {
  const { revisit } = useContext(PageVisitContext);
  const reduce = useReducedMotion();
  const text = String(value);
  const chars = [...text];
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; }, []);

  const animateFirst = rollIn && !revisit && !reduce;

  return (
    <span className={`relative inline-flex ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="relative inline-flex">
        <AnimatePresence initial={animateFirst} mode="popLayout">
          {chars.map((c, i) => {
            // Keyed by place from the right, so a changed digit swaps in place.
            const key = `${chars.length - i}:${c}`;
            const stagger = mounted.current ? 0 : delay + i * 0.05;
            return (
              <motion.span
                key={key}
                className="inline-block whitespace-pre"
                initial={reduce ? { opacity: 0 } : { y: '0.55em', opacity: 0, filter: 'blur(3px)' }}
                animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1, filter: 'blur(0px)' }}
                exit={reduce ? { opacity: 0 } : { y: '-0.55em', opacity: 0, filter: 'blur(3px)' }}
                transition={reduce
                  ? { duration: 0.15 }
                  : { type: 'spring', visualDuration: 0.5, bounce: 0.18, delay: stagger, opacity: { duration: 0.25, delay: stagger } }}
              >
                {c}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </span>
    </span>
  );
};
