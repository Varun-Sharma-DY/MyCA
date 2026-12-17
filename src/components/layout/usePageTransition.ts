import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Location } from 'react-router-dom';

/** How long the old screen takes to leave (matches .page-leave in index.css). */
const LEAVE_MS = 150;

interface Options {
  location: Location;
  /** Screens with the same key update in place (e.g. settings sections). */
  keyOf: (pathname: string) => string;
  /** Loads the next screen's code and data while the old one leaves. */
  prepare: (pathname: string) => Promise<unknown>;
  beforeSwap: (previousKey: string) => void;
  /** Runs once the new screen is in the DOM. */
  afterSwap: (nextKey: string) => void;
}

/**
 * Two-step page change: the old screen leaves, then the new one (already
 * loaded) is swapped in and slides into place. Only the page area animates, so
 * the navigation stays live and keeps its hover state.
 */
export function usePageTransition({ location, keyOf, prepare, beforeSwap, afterSwap }: Options) {
  const [shown, setShown] = useState(location);
  const [leaving, setLeaving] = useState(false);
  const shownRef = useRef(shown);
  shownRef.current = shown;
  const latest = useRef(location);
  latest.current = location;

  useEffect(() => {
    const previous = shownRef.current;
    if (location === previous) {
      setLeaving(false);
      return;
    }
    const previousKey = keyOf(previous.pathname);
    const nextKey = keyOf(location.pathname);
    if (previousKey === nextKey) {
      setShown(location);
      setLeaving(false);
      return;
    }

    let cancelled = false;
    setLeaving(true);
    const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));
    const ready = Promise.race([prepare(location.pathname).catch(() => undefined), wait(300)]);
    // Time the exit from when it is actually on screen, not from when React was
    // asked to start it (the capped wait covers a hidden tab, where frames stop).
    const painted = Promise.race([new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))), wait(250)]);
    Promise.all([ready, painted.then(() => wait(LEAVE_MS))]).then(() => {
      if (cancelled || latest.current !== location) return;
      beforeSwap(previousKey);
      flushSync(() => {
        setShown(location);
        setLeaving(false);
      });
      afterSwap(nextKey);
    });
    return () => { cancelled = true; };
    // Only a change of address starts a transition.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return { shown, leaving };
}
