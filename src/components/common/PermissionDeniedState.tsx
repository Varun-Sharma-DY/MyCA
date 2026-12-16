import React from 'react';
import { Lock } from 'lucide-react';
import { Button } from '../ui/Button';

interface PermissionDeniedStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  id?: string;
}

/**
 * Reusable "you don't have access" state for role-gated views. Explains
 * which roles can use the area and who to ask.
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
      className="glass mx-auto my-4 max-w-lg rounded-3xl p-6 text-center md:p-8 animate-in fade-in slide-in-from-bottom-2"
      role="alert"
    >
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 ring-1 ring-slate-200">
        <Lock size={22} aria-hidden="true" />
      </div>

      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{message}</p>

      {actionLabel && onAction && (
        <div className="mt-5 flex justify-center">
          <Button variant="secondary" onClick={onAction}>{actionLabel}</Button>
        </div>
      )}
    </div>
  );
};
