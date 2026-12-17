import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/**
 * Shows and hides content by smoothly opening and closing its height, so the
 * content below moves instead of jumping. Closing is a little quicker than
 * opening. With reduced motion it only fades.
 */
export const Collapse: React.FC<{ open: boolean; children: React.ReactNode; className?: string; id?: string }> = ({ open, children, className = '', id }) => {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          key="content"
          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1, transition: { height: { duration: 0.22, ease: [0.23, 1, 0.32, 1] }, opacity: { duration: 0.18, delay: 0.04 } } }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0, transition: { height: { duration: 0.18, ease: [0.23, 1, 0.32, 1] }, opacity: { duration: 0.12 } } }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
