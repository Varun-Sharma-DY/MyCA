import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

/**
 * With scroll bars hidden, these show where you are in a long page: a thin
 * progress line at the top of the content and a "back to top" button.
 */
export const ScrollAids: React.FC<{ scrollRef: React.RefObject<HTMLElement | null>; resetKey: string }> = ({ scrollRef, resetKey }) => {
  const bar = useRef<HTMLSpanElement>(null);
  const [showTop, setShowTop] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollHeight - el.clientHeight;
      const p = max > 4 ? el.scrollTop / max : 0;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${p})`;
        bar.current.style.opacity = max > 4 && el.scrollTop > 4 ? '1' : '0';
      }
      setShowTop(el.scrollTop > 600);
      const scrolled = el.scrollTop > 6 ? '1' : '0';
      if (document.documentElement.dataset.pageScrolled !== scrolled) document.documentElement.dataset.pageScrolled = scrolled;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    el.addEventListener('scroll', schedule, { passive: true });
    return () => { cancelAnimationFrame(frame); el.removeEventListener('scroll', schedule); };
  }, [scrollRef, resetKey]);

  const toTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    scrollRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <span aria-hidden="true" className="pointer-events-none relative z-20 block h-0 w-full">
        <span
          ref={bar}
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-linear-to-r from-indigo-600 to-teal-500 opacity-0 transition-opacity duration-200"
          style={{ transform: 'scaleX(0)' }}
        />
      </span>
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={toTop}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            aria-label="Back to top"
            title="Back to top"
            data-spatial-skip=""
            className="glass-float fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full text-slate-700 hover:text-indigo-700 md:bottom-6 md:right-6"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
