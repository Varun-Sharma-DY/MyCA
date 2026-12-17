/**
 * Pure geometry for arrow-key ("TV remote") navigation. Kept free of the DOM
 * so it can be unit-tested with plain boxes.
 */
export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export const KEY_DIRECTION: Record<string, Direction> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right'
};

const cx = (b: Box) => (b.left + b.right) / 2;
const cy = (b: Box) => (b.top + b.bottom) / 2;

/** Centres closer than this count as the same row or column (a focused card is lifted a few pixels). */
const ALIGN = 6;
/** Extra cost for a target that is not in line with the start at all. */
const OFF_LINE = 60;

/**
 * How far it is to move from `from` to `to` in `dir`, or null when `to` does
 * not lie in that direction. Lower is better: items straight ahead win over
 * items off to the side, and among those the nearer, better-aligned one wins.
 */
export function directionalScore(from: Box, to: Box, dir: Direction): number | null {
  let primary: number;
  switch (dir) {
    case 'right':
      if (cx(to) <= cx(from) + ALIGN || to.right <= from.right || to.left <= from.left) return null;
      primary = to.left - from.right;
      break;
    case 'left':
      if (cx(to) >= cx(from) - ALIGN || to.left >= from.left || to.right >= from.right) return null;
      primary = from.left - to.right;
      break;
    case 'down':
      if (cy(to) <= cy(from) + ALIGN || to.bottom <= from.bottom || to.top <= from.top) return null;
      primary = to.top - from.bottom;
      break;
    case 'up':
      if (cy(to) >= cy(from) - ALIGN || to.top >= from.top || to.bottom >= from.bottom) return null;
      primary = from.top - to.bottom;
      break;
  }
  primary = Math.max(0, primary);

  const horizontal = dir === 'left' || dir === 'right';
  const [a1, a2, b1, b2] = horizontal
    ? [from.top, from.bottom, to.top, to.bottom]
    : [from.left, from.right, to.left, to.right];
  // Distance across the direction of travel: 0 when the two are in line.
  const gap = Math.max(0, Math.max(a1, b1) - Math.min(a2, b2));
  const offset = Math.abs(horizontal ? cy(to) - cy(from) : cx(to) - cx(from));
  // Sideways moves stay on roughly the same line: something well above or
  // below is not "to the right".
  if (horizontal && gap > Math.max(from.bottom - from.top, to.bottom - to.top, 40) * 4) return null;
  return primary + gap * 3 + (gap > 0 ? OFF_LINE : 0) + offset * 0.12;
}

/** The best target among `candidates` in `dir`, or -1 when nothing lies that way. */
export function pickBest(from: Box, candidates: Box[], dir: Direction): number {
  let best = -1;
  let bestScore = Infinity;
  candidates.forEach((box, i) => {
    const s = directionalScore(from, box, dir);
    if (s !== null && s < bestScore) {
      bestScore = s;
      best = i;
    }
  });
  return best;
}

/** Index of the first box in reading order (top to bottom, then left to right). */
export function firstInReadingOrder(boxes: Box[]): number {
  let best = -1;
  boxes.forEach((b, i) => {
    if (best < 0) { best = i; return; }
    const cur = boxes[best];
    // Same visual row when their vertical spans overlap substantially.
    const sameRow = Math.min(b.bottom, cur.bottom) - Math.max(b.top, cur.top) > Math.min(b.bottom - b.top, cur.bottom - cur.top) * 0.5;
    if (sameRow ? b.left < cur.left : b.top < cur.top) best = i;
  });
  return best;
}
