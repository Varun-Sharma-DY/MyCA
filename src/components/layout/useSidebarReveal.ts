import { useCallback, useEffect, useRef, useState } from 'react';

const OPEN_DELAY = 80;
const CLOSE_DELAY = 220;
const PIN_KEY = 'myca_sidebar_pinned';

/**
 * Open/close behaviour for the icon rail:
 *  - mouse hover opens after a short intent delay and closes after a grace period;
 *  - keyboard focus inside keeps it open;
 *  - touch screens toggle it with a button (tapping outside closes it);
 *  - "pin" keeps it open and makes room for it instead of overlaying.
 */
export function useSidebarReveal(holdOpen: boolean) {
  const rootRef = useRef<HTMLElement | null>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const [hover, setHover] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [touch, setTouch] = useState(false);
  const [pinned, setPinned] = useState<boolean>(() => {
    try { return localStorage.getItem(PIN_KEY) === '1'; } catch { return false; }
  });

  useEffect(() => {
    try { localStorage.setItem(PIN_KEY, pinned ? '1' : '0'); } catch { /* storage unavailable */ }
  }, [pinned]);

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };
  useEffect(() => clearTimers, []);

  const onPointerEnter = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimers();
    openTimer.current = window.setTimeout(() => setHover(true), OPEN_DELAY);
  }, []);

  const onPointerLeave = useCallback((e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimers();
    closeTimer.current = window.setTimeout(() => setHover(false), CLOSE_DELAY);
  }, []);

  const onFocus = useCallback((e: React.FocusEvent) => {
    // Mouse clicks also focus buttons; only keyboard focus should hold it open.
    if ((e.target as HTMLElement).matches(':focus-visible')) setKeyboard(true);
  }, []);

  const onBlur = useCallback((e: React.FocusEvent) => {
    if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setKeyboard(false);
  }, []);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    clearTimers();
    setHover(false);
    setKeyboard(false);
    setTouch(false);
    (document.activeElement as HTMLElement | null)?.blur();
  }, []);

  useEffect(() => {
    if (!touch) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setTouch(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [touch]);

  const expanded = pinned || hover || keyboard || touch || holdOpen;

  return {
    rootRef,
    expanded,
    pinned,
    togglePinned: () => setPinned(p => !p),
    toggleTouch: () => setTouch(t => !t),
    closeAfterNavigate: () => setTouch(false),
    handlers: { onPointerEnter, onPointerLeave, onFocus, onBlur, onKeyDown }
  };
}
