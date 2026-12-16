import { useEffect, useLayoutEffect, useRef } from 'react';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(',');

/**
 * Focus management for dialogs: remembers what had focus before opening,
 * moves focus inside, keeps Tab cycling within the dialog, and restores focus
 * to the original control on close. Also records where the dialog was opened
 * from, so it can visually grow out of that control.
 */
export function useDialogFocus(open: boolean, containerRef: React.RefObject<HTMLElement | null>) {
  const returnTo = useRef<HTMLElement | null>(null);
  const originRect = useRef<DOMRect | null>(null);

  // Capture the opener synchronously, before focus moves.
  useLayoutEffect(() => {
    if (!open) return;
    const active = document.activeElement as HTMLElement | null;
    returnTo.current = active && active !== document.body ? active : null;
    originRect.current = returnTo.current ? returnTo.current.getBoundingClientRect() : null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    if (!container) return;

    const frame = window.requestAnimationFrame(() => {
      if (container.contains(document.activeElement)) return; // e.g. an autoFocus input
      // Prefer an explicit target, then the first form field; otherwise the
      // dialog itself (so screen readers announce it and no close button is
      // pre-focused by surprise).
      const preferred = container.querySelector<HTMLElement>('[data-autofocus]');
      const firstField = container.querySelector<HTMLElement>('input:not([disabled]):not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), select:not([disabled]), textarea:not([disabled])');
      (preferred ?? firstField ?? container).focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(n => n.offsetParent !== null || n === document.activeElement);
      if (nodes.length === 0) { e.preventDefault(); return; }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    container.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      container.removeEventListener('keydown', onKeyDown);
      const target = returnTo.current;
      // Restore focus after the closing frame, if the opener still exists.
      window.requestAnimationFrame(() => {
        if (target && document.contains(target)) target.focus({ preventScroll: true });
      });
    };
  }, [open, containerRef]);

  return originRect;
}
