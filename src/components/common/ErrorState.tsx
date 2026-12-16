import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  id?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "We couldn't load your compliance data",
  message,
  onRetry,
  id = 'error-state-card'
}) => {
  return (
    <div
      id={id}
      className="p-6 md:p-8 rounded-xl border border-rose-200 bg-rose-50/50 text-center max-w-lg mx-auto my-6"
      role="alert"
    >
      <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
        <AlertTriangle size={22} aria-hidden="true" />
      </div>

      <h3 className="text-base font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600 mb-5 leading-relaxed">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-rose-700 bg-white hover:bg-rose-50 border border-rose-200 rounded-lg shadow-2xs transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500"
        >
          <RefreshCw size={15} />
          <span>Try again</span>
        </button>
      )}
    </div>
  );
};
