import { useEffect, useRef } from 'react';

/**
 * A small sideways shake when something fails again (a repeated identical
 * error would otherwise change nothing on screen, and the button looks
 * broken). Pass a counter that goes up on every failed attempt; the first
 * failure does not shake (it appears), later ones do. With reduced motion the
 * element flashes a red ring instead of moving.
 */
export function useNudge<T extends HTMLElement>(attempt: number) {
  const ref = useRef<T>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = ref.current;
    if (!el || attempt < 2 || typeof el.animate !== 'function') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.animate(
        [{ boxShadow: '0 0 0 3px rgb(225 29 72 / 0.45)' }, { boxShadow: '0 0 0 3px rgb(225 29 72 / 0)' }],
        { duration: 600, easing: 'ease-out' }
      );
    } else {
      el.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(0)' }],
        { duration: 320, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }
      );
    }
  }, [attempt]);
  return ref;
}
