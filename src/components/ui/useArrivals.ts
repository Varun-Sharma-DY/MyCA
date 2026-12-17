import { useEffect, useRef, useState } from 'react';

/**
 * Remembers which items of a list were already there, and reports the ones
 * that arrive afterwards (because of something the user just did), so they
 * can be marked with `data-arrived` and briefly highlighted (see index.css).
 * Items present when the list first appears are never marked.
 */
export function useArrivals(ids: readonly string[]): Set<string> {
  const known = useRef<Set<string> | null>(null);
  const [arrived, setArrived] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (known.current === null) {
      known.current = new Set(ids);
      return;
    }
    const fresh = ids.filter(id => !known.current!.has(id));
    ids.forEach(id => known.current!.add(id));
    if (fresh.length === 0) return;
    setArrived(new Set(fresh));
    const t = window.setTimeout(() => setArrived(new Set()), 1800);
    return () => window.clearTimeout(t);
  }, [ids.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  return arrived;
}
