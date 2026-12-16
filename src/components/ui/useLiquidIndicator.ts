import { useCallback, useLayoutEffect, useRef } from 'react';
import { animate, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react';
import { SPRING } from './motionTokens';

type Axis = 'x' | 'y';

interface LiquidIndicator {
  containerRef: React.RefObject<HTMLElement | null>;
  /** Callback ref for each selectable item, keyed by its value. */
  register: (key: string) => (el: HTMLElement | null) => void;
  /** Start edge (left/top) and length (width/height) in px, relative to the container. */
  start: MotionValue<number>;
  size: MotionValue<number>;
  /** Cross-axis placement, so the indicator also follows items that wrap or differ in height. */
  crossStart: MotionValue<number>;
  crossSize: MotionValue<number>;
  /** 0 until the first measurement, so the indicator never flashes at 0,0. */
  ready: MotionValue<number>;
}

/**
 * Selection indicator with a liquid glide: when the selection moves, the
 * leading edge travels first on a stiff spring and the trailing edge follows
 * on a softer one, so the indicator stretches in flight and settles back to
 * its resting shape. Movement uses springs, so an interrupted selection
 * redirects smoothly. Reduced motion jumps straight to the target.
 */
export function useLiquidIndicator(activeKey: string | null | undefined, axis: Axis = 'x'): LiquidIndicator {
  const containerRef = useRef<HTMLElement | null>(null);
  const items = useRef(new Map<string, HTMLElement>());
  const reduce = useReducedMotion();

  const a = useMotionValue(0);
  const b = useMotionValue(0);
  const crossStart = useMotionValue(0);
  const crossSize = useMotionValue(0);
  const ready = useMotionValue(0);
  const size = useTransform(() => Math.max(0, b.get() - a.get()));
  const measured = useRef(false);

  const register = useCallback((key: string) => (el: HTMLElement | null) => {
    if (el) items.current.set(key, el);
    else items.current.delete(key);
  }, []);

  const measure = useCallback((instant: boolean) => {
    const container = containerRef.current;
    const el = activeKey != null ? items.current.get(activeKey) : undefined;
    if (!container || !el) {
      ready.set(0);
      return;
    }
    const c = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const nextA = axis === 'x' ? r.left - c.left : r.top - c.top;
    const nextB = axis === 'x' ? r.right - c.left : r.bottom - c.top;
    const nextCS = axis === 'x' ? r.top - c.top : r.left - c.left;
    const nextCSize = axis === 'x' ? r.height : r.width;

    if (instant || reduce || !measured.current) {
      a.jump(nextA);
      b.jump(nextB);
      crossStart.jump(nextCS);
      crossSize.jump(nextCSize);
      measured.current = true;
      ready.set(1);
      return;
    }

    const forward = nextA > a.get();
    animate(a, nextA, forward ? SPRING.trailing : SPRING.snappy);
    animate(b, nextB, forward ? SPRING.snappy : SPRING.trailing);
    animate(crossStart, nextCS, SPRING.snappy);
    animate(crossSize, nextCSize, SPRING.snappy);
    ready.set(1);
  }, [activeKey, axis, reduce, a, b, crossStart, crossSize, ready]);

  useLayoutEffect(() => {
    measure(false);
  }, [measure]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure(true));
    ro.observe(container);
    items.current.forEach(el => ro.observe(el));
    return () => ro.disconnect();
  }, [measure]);

  return { containerRef, register, start: a, size, crossStart, crossSize, ready };
}
