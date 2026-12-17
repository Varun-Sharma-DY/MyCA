import { useEffect } from 'react';

const TARGETS = '[data-reveal], [data-reveal-children] > *';

/**
 * Content further down a page eases in as it scrolls into view, a few items
 * at a time, instead of already sitting there. Mark an element with
 * `data-reveal`, or a container with `data-reveal-children` to reveal each of
 * its children.
 *
 * Anything already on screen when it appears is left alone (the page's own
 * entrance covers it), as is everything on a page seen before this session and
 * everything when reduced motion is preferred. Elements are only hidden once
 * this has decided to reveal them, so nothing can stay hidden if it doesn't run.
 */
export function useScrollReveal(rootRef: React.RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const io = new IntersectionObserver(entries => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        // Items arriving together follow one another.
        el.style.setProperty('--reveal-delay', `${Math.min(n++, 5) * 60}ms`);
        el.dataset.reveal = 'in';
      }
    }, { root, rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    const seen = new WeakSet<Element>();
    const scan = () => {
      const rootBox = root.getBoundingClientRect();
      root.querySelectorAll<HTMLElement>(TARGETS).forEach(el => {
        if (seen.has(el) || el.closest('.page-snapshot')) return;
        seen.add(el);
        const box = el.getBoundingClientRect();
        if (box.height === 0 || el.closest('.is-revisit') || box.top < rootBox.bottom - 16) return;
        el.dataset.reveal = 'wait';
        io.observe(el);
      });
    };

    let frame = 0;
    // New content is classified before it is painted (mutation callbacks run first).
    const mo = new MutationObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; scan(); });
      scan();
    });
    scan();
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [rootRef]);
}
