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

/** Springy settle shared by lists that re-order when filtered. */
export const LIST_SPRING: Transition = { type: 'spring', visualDuration: 0.42, bounce: 0.12 };

/**
 * Motion for an item in a filterable list: items that stay glide to their new
 * place, new ones rise in, removed ones shrink away quickly. With reduced
 * motion, items only fade.
 */
export function listItemMotion(reduce: boolean) {
  return reduce
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: { duration: 0.12 } },
        transition: { duration: 0.15 }
      }
    : {
        layout: 'position' as const,
        initial: { opacity: 0, scale: 0.97, y: 10 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] } },
        transition: LIST_SPRING
      };
}
