import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Location } from 'react-router-dom';

/** After this long without the next page ready, the current one shows it is waiting. */
const PENDING_AFTER_MS = 120;
/** Never hold a navigation longer than this; the page shows its own loading state. */
const MAX_WAIT_MS = 400;

interface Options {
  location: Location;
  /** Screens with the same key update in place (e.g. settings sections). */
  keyOf: (pathname: string) => string;
  /** Loads the next screen's code and data. */
  prepare: (pathname: string) => Promise<unknown>;
  beforeSwap: (previousKey: string) => void;
  /** Runs once the new screen is in the DOM. */
  afterSwap: (nextKey: string) => void;
}

/**
 * Decides when the page area switches to a new address. The new page is
 * swapped in as soon as its code and data are ready (normally at once: both
 * are preloaded), in one synchronous update, so PageSwap can animate the old
 * page out and the new one in together. While a slow page is still loading,
 * `pending` is set so the current page can show that it is waiting.
 */
export function usePageTransition({ location, keyOf, prepare, beforeSwap, afterSwap }: Options) {
  const [shown, setShown] = useState(location);
  const [pending, setPending] = useState(false);
  const shownRef = useRef(shown);
  shownRef.current = shown;
  const latest = useRef(location);
  latest.current = location;

  useEffect(() => {
    const previous = shownRef.current;
    if (location === previous) {
      setPending(false);
      return;
    }
    const previousKey = keyOf(previous.pathname);
    const nextKey = keyOf(location.pathname);
    if (previousKey === nextKey) {
      setShown(location);
      setPending(false);
      return;
    }

    let cancelled = false;
    const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));
    const pendingTimer = window.setTimeout(() => { if (!cancelled) setPending(true); }, PENDING_AFTER_MS);
    Promise.race([prepare(location.pathname).catch(() => undefined), wait(MAX_WAIT_MS)]).then(() => {
      window.clearTimeout(pendingTimer);
      if (cancelled || latest.current !== location) return;
      beforeSwap(previousKey);
      flushSync(() => {
        setShown(location);
        setPending(false);
      });
      afterSwap(nextKey);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(pendingTimer);
    };
    // Only a change of address starts a transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return { shown, pending };
}
