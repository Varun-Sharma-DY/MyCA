import { useCallback, useState } from 'react';

/**
 * View state that survives navigating away and back (filters, search terms,
 * selected tabs) for the rest of the browser session. It is kept in memory
 * only — not persisted to storage — so it never outlives the session or
 * leaks between signed-in users after a reload.
 *
 * Keys should include the business id so each business keeps its own view.
 */
const store = new Map<string, unknown>();

export function useViewState<T>(key: string, initial: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    if (store.has(key)) return store.get(key) as T;
    return typeof initial === 'function' ? (initial as () => T)() : initial;
  });

  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue(prev => {
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      store.set(key, resolved);
      return resolved;
    });
  }, [key]);

  return [value, set];
}

/**
 * Pre-sets a remembered view before navigating to it, e.g. opening
 * Compliance already filtered to overdue items from a dashboard tile.
 */
export function presetViewState<T>(key: string, value: T): void {
  store.set(key, value);
}

/** Clears remembered view state (used on sign-out). */
export function clearViewState(): void {
  store.clear();
}
