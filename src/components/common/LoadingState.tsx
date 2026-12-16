import React from 'react';
import { SkeletonList } from '../ui/Skeleton';

interface LoadingStateProps {
  message?: string;
  subMessage?: string;
  fullscreen?: boolean;
  /** Number of placeholder rows for in-page loading. */
  rows?: number;
}

/**
 * In-page loading shows skeleton rows that hold the layout's space (no
 * spinner, no layout jump). Full-screen loading is reserved for app start-up
 * and shows the brand mark on the ink canvas.
 */
export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading compliance records...',
  subMessage = 'Synchronizing with statutory regulatory calendars',
  fullscreen = false,
  rows = 3
}) => {
  if (fullscreen) {
    return (
      <div className="login-canvas fixed inset-0 z-50 flex items-center justify-center" role="status" aria-live="polite">
        <div className="flex flex-col items-center px-6 text-center animate-in fade-in duration-300">
          <div className="relative mb-6 h-14 w-14">
            <span className="absolute inset-0 rounded-2xl bg-indigo-500/30 blur-xl animate-pulse" aria-hidden="true" />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl glass-ink">
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3 L21 20 H14.5 L12 15.5 L9.5 20 H3 Z" fill="white" />
              </svg>
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-teal-400 ring-2 ring-slate-900" />
            </span>
          </div>
          <p className="text-sm font-semibold text-white">{message}</p>
          {subMessage && <p className="mt-1 max-w-sm text-xs text-slate-400">{subMessage}</p>}
          <span className="mt-5 block h-1 w-40 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
            <span className="block h-full w-1/3 rounded-full bg-gradient-to-r from-indigo-400 to-teal-300 animate-[myca-btn-sweep_1.2s_ease-in-out_infinite]" />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div role="status" aria-live="polite" className="py-2">
      <span className="sr-only">{message}{subMessage ? `. ${subMessage}` : ''}</span>
      <SkeletonList rows={rows} />
    </div>
  );
};
