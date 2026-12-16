import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring, useReducedMotion, type MotionValue } from 'motion/react';
import { canHoverPrecisely } from './motionTokens';

/**
 * Pointer-velocity tilt for floating glass panels. Fast movement tips the
 * panel a little further; slow movement barely moves it; when the pointer
 * stops, the panel settles back. Clamped to `max` degrees, desktop only,
 * and disabled for reduced motion.
 */
export function useVelocityTilt<T extends HTMLElement>(max = 5): {
  ref: React.RefObject<T | null>;
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
} {
  const ref = useRef<T | null>(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 140, damping: 16, mass: 0.6 });
  const rotateY = useSpring(ry, { stiffness: 140, damping: 16, mass: 0.6 });

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !canHoverPrecisely()) return;

    let lastX = 0, lastY = 0, lastT = 0;
    let settle = 0;
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const dt = Math.max(8, now - lastT);
      const vx = lastT ? (e.clientX - lastX) / dt : 0;
      const vy = lastT ? (e.clientY - lastY) / dt : 0;
      lastX = e.clientX; lastY = e.clientY; lastT = now;

      ry.set(clamp(px * max * 0.6 + vx * 4));
      rx.set(clamp(-py * max * 0.6 - vy * 4));

      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        ry.set(clamp(px * max * 0.4));
        rx.set(clamp(-py * max * 0.4));
      }, 90);
    };
    const onLeave = () => {
      window.clearTimeout(settle);
      lastT = 0;
      rx.set(0);
      ry.set(0);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      window.clearTimeout(settle);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [max, reduce, rx, ry]);

  return { ref, rotateX, rotateY };
}
