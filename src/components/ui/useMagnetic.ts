import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring, useReducedMotion, type MotionValue } from 'motion/react';
import { canHoverPrecisely } from './motionTokens';

interface MagneticResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** The label moves slightly further than its surface, so it appears to lead. */
  labelX: MotionValue<number>;
  labelY: MotionValue<number>;
}

const SPRING = { stiffness: 220, damping: 18, mass: 0.5 };

/**
 * Magnetic pull toward the pointer for primary actions on desktop. The
 * surface leans at most `strength` px; the label moves 1.6x that. It is a
 * no-op on touch devices and when the user prefers reduced motion, and it
 * never changes the element's hit area, so clicking and focus are unaffected.
 */
export function useMagnetic<T extends HTMLElement>(enabled: boolean, strength = 5): MagneticResult<T> {
  const ref = useRef<T | null>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);
  const rawLX = useMotionValue(0);
  const rawLY = useMotionValue(0);
  const labelX = useSpring(rawLX, SPRING);
  const labelY = useSpring(rawLY, SPRING);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || reduce || !canHoverPrecisely()) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const cx = Math.max(-1, Math.min(1, dx));
        const cy = Math.max(-1, Math.min(1, dy));
        rawX.set(cx * strength);
        rawY.set(cy * strength * 0.6);
        rawLX.set(cx * strength * 1.6);
        rawLY.set(cy * strength * 0.9);
      });
    };
    const onLeave = () => {
      rawX.set(0); rawY.set(0); rawLX.set(0); rawLY.set(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, reduce, strength, rawX, rawY, rawLX, rawLY]);

  return { ref, x, y, labelX, labelY };
}
