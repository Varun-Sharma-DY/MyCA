import { useState, useEffect, useCallback, useRef, DependencyList } from 'react';
import { resourceCache } from './resourceCache';

export interface AsyncState<T> {
  data: T | undefined;
  error: string | null;
  isLoading: boolean;
  /** Re-runs the loader (e.g. wire to ErrorState's onRetry). */
  retry: () => void;
}

/**
 * Standard load / error / retry pattern for service calls. Pages currently
 * hand-roll this with their own useState + useEffect; new code should use
 * this instead and render LoadingState / ErrorState / EmptyState from it.
 *
 *   const { data, error, isLoading, retry } = useAsync(
 *     () => calendarService.getDeadlines(businessId), [businessId]
 *   );
 *
 * Results from a superseded run (deps changed mid-flight) are ignored.
 * With a `cacheKey`, the last result is shown immediately (no loading state)
 * while a fresh one is fetched.
 */
export function useAsync<T>(loader: () => Promise<T>, deps: DependencyList, cacheKey?: string): AsyncState<T> {
  const cached = cacheKey ? resourceCache.get<T>(cacheKey) : undefined;
  const [state, setState] = useState<{ key?: string; data: T | undefined }>({ key: cacheKey, data: cached });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(cached === undefined);
  const [attempt, setAttempt] = useState(0);
  const runId = useRef(0);

  useEffect(() => {
    const thisRun = ++runId.current;
    setIsLoading(!(cacheKey && resourceCache.has(cacheKey)));
    setError(null);

    loader()
      .then(result => {
        if (runId.current !== thisRun) return;
        if (cacheKey) resourceCache.set(cacheKey, result);
        setState({ key: cacheKey, data: result });
      })
      .catch((err: any) => {
        if (runId.current === thisRun) setError(err?.message || 'Something went wrong. Please try again.');
      })
      .finally(() => {
        if (runId.current === thisRun) setIsLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const retry = useCallback(() => setAttempt(a => a + 1), []);

  // After a key change (another business), never show the previous key's data.
  const data = cacheKey && state.key !== cacheKey ? cached : state.data;
  return { data, error, isLoading: isLoading && data === undefined, retry };
}
