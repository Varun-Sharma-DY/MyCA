import { useState, useEffect, useCallback, useRef, DependencyList } from 'react';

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
 */
export function useAsync<T>(loader: () => Promise<T>, deps: DependencyList): AsyncState<T> {
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [attempt, setAttempt] = useState(0);
  const runId = useRef(0);

  useEffect(() => {
    const thisRun = ++runId.current;
    setIsLoading(true);
    setError(null);

    loader()
      .then(result => {
        if (runId.current === thisRun) setData(result);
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

  return { data, error, isLoading, retry };
}
