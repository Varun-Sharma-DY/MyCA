import { useEffect } from 'react';
import { canHoverPrecisely } from './motionTokens';

/** Every surface that gets the cursor glow (the look itself is in index.css). */
export const SPOT_SELECTOR = [
  '.glass',
  '.glass-strong',
  '.glass-ink',
  '[data-spot]',
  'main .bg-white.border.rounded-xl',
  'main .bg-white.border.rounded-2xl',
  '[role="dialog"] .bg-white.border.rounded-xl'
].join(',');

/**
 * One delegated pointer listener for the whole app: it writes the cursor
 * position onto the hovered card as --mx / --my, and CSS draws the glow there.
 * Desktop pointers only.
 */
export function useSpotlight(): void {
  useEffect(() => {
    if (!canHoverPrecisely()) return;
    let frame = 0;
    let last: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      const e = last;
      if (!e || !(e.target instanceof Element)) return;
      const card = e.target.closest<HTMLElement>(SPOT_SELECTOR);
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);
}
