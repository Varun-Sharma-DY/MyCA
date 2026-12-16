/**
 * Motion language for MyCA. One place for durations, curves and springs so
 * every transition in the product moves the same way.
 *
 * Rule of thumb: the more often an interaction happens, the less it moves.
 * Navigation and first-time reveals get the expressive values; repeated
 * actions (saving, filtering, tab switching) get the quick ones.
 */
import type { Transition } from 'motion/react';

export const EASE = {
  /** Decelerating — things arriving. */
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  /** Symmetric — things moving within the screen. */
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
  /** Accelerating — things leaving. */
  in: [0.55, 0, 1, 0.45] as [number, number, number, number]
};

export const DUR = {
  instant: 0.11,
  fast: 0.17,
  base: 0.24,
  slow: 0.38
};

export const SPRING = {
  /** Selection indicators, knobs — settles quickly with a hint of overshoot. */
  snappy: { type: 'spring', stiffness: 520, damping: 38, mass: 0.7 } as Transition,
  /** Trailing edge of a liquid indicator — catches up a little later. */
  trailing: { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 } as Transition,
  /** Panels and popovers. */
  panel: { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 } as Transition,
  /** Magnetic / tilt settle. */
  soft: { type: 'spring', stiffness: 180, damping: 18, mass: 0.6 } as Transition
};

/**
 * Page-to-page continuity: short exit, slightly longer arrival. Opacity and
 * transform only — a blur over a whole page is too expensive to animate on
 * ordinary hardware, so blur is kept to small surfaces (icons, popovers).
 */
export const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.22, ease: EASE.out } },
  exit: { opacity: 0, y: -4, transition: { duration: 0.1, ease: EASE.in } }
};

export const REDUCED_PAGE_VARIANTS = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.08 } }
};

/** Popovers and menus grow out of the control that opened them. */
export const POPOVER_VARIANTS = {
  initial: { opacity: 0, scale: 0.94, y: -4, filter: 'blur(6px)' },
  animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', transition: SPRING.panel },
  exit: { opacity: 0, scale: 0.97, y: -2, filter: 'blur(4px)', transition: { duration: 0.12, ease: EASE.in } }
};

/** Icon swaps: blur crossfade instead of a hard cut. */
export const ICON_SWAP = {
  initial: { opacity: 0, scale: 0.6, filter: 'blur(4px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: DUR.fast, ease: EASE.out } },
  exit: { opacity: 0, scale: 0.6, filter: 'blur(4px)', transition: { duration: 0.1, ease: EASE.in } }
};

/** True on devices with a precise pointer that can hover (desktop). */
export function canHoverPrecisely(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}
