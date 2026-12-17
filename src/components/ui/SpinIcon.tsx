import React, { useEffect, useRef } from 'react';

const TURN_MS = 900;

/**
 * Spins its icon while `spinning` is true. When the work finishes, the icon
 * completes the turn it is in and eases to rest instead of snapping back to
 * the start (CSS `animate-spin` simply stops wherever it is).
 */
export const SpinIcon: React.FC<{ spinning: boolean; children: React.ReactNode; className?: string }> = ({ spinning, children, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const loop = useRef<Animation | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof el.animate !== 'function') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (spinning) {
      if (reduce) return;
      loop.current = el.animate([{ rotate: '0deg' }, { rotate: '360deg' }], { duration: TURN_MS, iterations: Infinity, easing: 'linear' });
      return;
    }
    const running = loop.current;
    if (!running) return;
    const elapsed = Number(running.currentTime ?? 0) % TURN_MS;
    running.cancel();
    loop.current = null;
    const angle = (elapsed / TURN_MS) * 360;
    if (angle > 1) {
      el.animate([{ rotate: `${angle}deg` }, { rotate: '360deg' }], { duration: 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    }
  }, [spinning]);

  useEffect(() => () => loop.current?.cancel(), []);

  return <span ref={ref} className={`inline-flex ${className}`} aria-hidden="true">{children}</span>;
};
