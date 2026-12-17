import { useCallback, useEffect, useState, type CSSProperties } from 'react';

interface ScrollFadeOptions {
  /** Which way the element scrolls. */
  axis?: 'x' | 'y';
  /** Width of the fade in px. */
  size?: number;
  /** Turn vertical wheel movement into sideways scrolling (tab rows, wide tables). */
  wheelToHorizontal?: boolean;
  /** Let a mouse drag the content sideways. */
  dragScroll?: boolean;
}

/**
 * Scroll bars are hidden app-wide, so scrollable areas show a soft fade on
 * whichever edge has more content beyond it. Returns a callback ref (so it
 * also works for elements that mount later, e.g. inside dialogs) and the
 * mask style to spread onto the same element.
 */
export function useScrollFade<T extends HTMLElement = HTMLDivElement>({
  axis = 'y',
  size = 28,
  wheelToHorizontal = false,
  dragScroll = false
}: ScrollFadeOptions = {}) {
  const [node, setNode] = useState<T | null>(null);
  const [edges, setEdges] = useState({ start: false, end: false });
  const ref = useCallback((el: T | null) => setNode(el), []);

  useEffect(() => {
    if (!node) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const pos = axis === 'x' ? node.scrollLeft : node.scrollTop;
      const view = axis === 'x' ? node.clientWidth : node.clientHeight;
      const total = axis === 'x' ? node.scrollWidth : node.scrollHeight;
      const start = pos > 2;
      const end = pos + view < total - 2;
      setEdges(e => (e.start === start && e.end === end ? e : { start, end }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };

    measure();
    node.addEventListener('scroll', schedule, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    const observeChildren = () => {
      if (!ro) return;
      ro.observe(node);
      Array.from(node.children).forEach(c => ro.observe(c));
    };
    observeChildren();
    const mo = typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => { observeChildren(); schedule(); })
      : null;
    mo?.observe(node, { childList: true });

    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener('scroll', schedule);
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [node, axis]);

  useEffect(() => {
    if (!node || axis !== 'x' || !wheelToHorizontal) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const max = node.scrollWidth - node.clientWidth;
      // Only take over the wheel while there is somewhere sideways to go.
      if (max <= 1 || (e.deltaY < 0 && node.scrollLeft <= 0) || (e.deltaY > 0 && node.scrollLeft >= max - 1)) return;
      e.preventDefault();
      node.scrollLeft += e.deltaY;
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [node, axis, wheelToHorizontal]);

  useEffect(() => {
    if (!node || axis !== 'x' || !dragScroll) return;
    let startX = 0, startLeft = 0, down = false, dragged = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if ((e.target as Element).closest('button, a, input, select, textarea, label')) return;
      if (node.scrollWidth <= node.clientWidth + 1) return;
      down = true; dragged = false; startX = e.clientX; startLeft = node.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!dragged && Math.abs(dx) < 5) return;
      dragged = true;
      node.style.cursor = 'grabbing';
      node.style.userSelect = 'none';
      node.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      down = false;
      node.style.cursor = '';
      node.style.userSelect = '';
    };
    const onClick = (e: MouseEvent) => {
      if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; }
    };
    node.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    node.addEventListener('click', onClick, true);
    return () => {
      node.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      node.removeEventListener('click', onClick, true);
    };
  }, [node, axis, dragScroll]);

  let style: CSSProperties | undefined;
  if (edges.start || edges.end) {
    const dir = axis === 'x' ? 'to right' : 'to bottom';
    const a = edges.start ? `transparent, black ${size}px` : 'black';
    const b = edges.end ? `black calc(100% - ${size}px), transparent` : 'black';
    const mask = `linear-gradient(${dir}, ${a}, ${b})`;
    style = { WebkitMaskImage: mask, maskImage: mask };
  }

  return { ref, style, node, edges };
}
