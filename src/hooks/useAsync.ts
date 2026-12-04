import { useCallback, useEffect, useState, type DependencyList } from 'react';
import { getErrorMessage } from '../services/ApiError';

interface AsyncState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

export interface AsyncResult<T> extends AsyncState<T> {
  reload: () => void;
}

/**
 * Runs an async loader whenever the dependencies change, cancelling outdated requests.
 */
export function useAsync<T>(loader: (signal: AbortSignal) => Promise<T>, deps: DependencyList): AsyncResult<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: null, error: null, isLoading: true });
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((previous) => ({ ...previous, isLoading: true, error: null }));

    loader(controller.signal)
      .then((data) => setState({ data, error: null, isLoading: false }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setState((previous) => ({ ...previous, error: getErrorMessage(error), isLoading: false }));
        }
      });

    return () => controller.abort();
    // The loader is intentionally driven by the caller-provided dependencies.
  }, [...deps, reloadCount]);

  const reload = useCallback(() => setReloadCount((count) => count + 1), []);

  return { ...state, reload };
}
