import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  id?: string;
  /** Reassurance about the user's data, shown under the message. */
  dataNote?: string;
}

/**
 * What failed, what the user can do, and whether their work is safe. Never
 * shows stack traces; the technical detail stays in the console.
 */
export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "We couldn't load your compliance data",
  message,
  onRetry,
  id = 'error-state-card',
  dataNote = 'Nothing you have saved has been lost. You can try again, or move to another section and come back.'
}) => {
  return (
    <div
      id={id}
      className="glass mx-auto my-4 max-w-lg rounded-3xl p-6 text-center md:p-8 animate-in fade-in slide-in-from-bottom-2"
      role="alert"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-200">
        <AlertTriangle size={22} aria-hidden="true" />
      </div>

      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{message}</p>
      {dataNote && <p className="mt-2 text-xs text-slate-500">{dataNote}</p>}

      {onRetry && (
        <div className="mt-5 flex justify-center">
          <Button variant="secondary" onClick={onRetry} leadingIcon={<RefreshCw size={15} aria-hidden="true" />}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
};
