import React from 'react';
import { Lock } from 'lucide-react';

interface PermissionDeniedStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  id?: string;
}

/**
 * Reusable "you don't have access" state for role-gated views
 * (see authService.hasRole). Follows the same card pattern as ErrorState /
 * EmptyState. Not yet used by any screen — no current view gates by role.
 */
export const PermissionDeniedState: React.FC<PermissionDeniedStateProps> = ({
  title = "You don't have access to this section",
  message = 'Your role for this business does not include permission to view this area. Contact the business owner if you need access.',
  actionLabel,
  onAction,
  id = 'permission-denied-state'
}) => {
  return (
    <div
      id={id}
      className="p-6 md:p-8 rounded-xl border border-slate-200 bg-slate-50/60 text-center max-w-lg mx-auto my-6"
      role="alert"
    >
      <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center mx-auto mb-3">
        <Lock size={22} aria-hidden="true" />
      </div>

      <h3 className="text-base font-bold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600 mb-5 leading-relaxed">{message}</p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-xs transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
