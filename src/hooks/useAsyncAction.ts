import { useCallback, useState } from 'react';
import { getErrorMessage } from '../services/ApiError';

export interface Feedback {
  variant: 'success' | 'error';
  message: string;
}

/**
 * Runs user-triggered mutations, exposing a busy flag and a feedback message.
 */
export function useAsyncAction() {
  const [isRunning, setIsRunning] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const run = useCallback(async (action: () => Promise<unknown>, successMessage?: string): Promise<boolean> => {
    setIsRunning(true);
    setFeedback(null);
    try {
      await action();
      if (successMessage) setFeedback({ variant: 'success', message: successMessage });
      return true;
    } catch (error) {
      setFeedback({ variant: 'error', message: getErrorMessage(error) });
      return false;
    } finally {
      setIsRunning(false);
    }
  }, []);

  return { run, isRunning, feedback, setFeedback };
}
