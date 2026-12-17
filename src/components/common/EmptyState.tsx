import React from 'react';
import { LucideIcon, Inbox } from 'lucide-react';
import { EmptyGlassTile } from '../ui/Glass3D';
import { Button } from '../ui/Button';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  id?: string;
  /** Smaller variant for use inside cards and dialogs. */
  compact?: boolean;
}

/**
 * Explains an empty area: what is missing, why the area exists, and the one
 * action that moves the user forward (when their role allows it).
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  id = 'empty-state',
  compact = false
}) => {
  return (
    <div
      id={id}
      className={`mx-auto flex max-w-lg flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-2 ${
        compact ? 'px-4 py-6' : 'my-4 rounded-3xl px-6 py-10 md:px-10 md:py-12 glass'
      }`}
    >
      <div className={compact ? 'mb-3 scale-[0.8]' : 'mb-5'}>
        <EmptyGlassTile icon={Icon} />
      </div>

      <h3 className={`${compact ? 'text-sm' : 'text-base'} font-bold text-slate-900`}>{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600">{description}</p>

      {((actionLabel && onAction) || (secondaryActionLabel && onSecondaryAction)) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {actionLabel && onAction && (
            <Button variant="primary" onClick={onAction}>{actionLabel}</Button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <Button variant="secondary" onClick={onSecondaryAction}>{secondaryActionLabel}</Button>
          )}
        </div>
      )}
    </div>
  );
};

/** A one-line note for an empty list inside a card or dialog, styled the same everywhere. */
export const InlineEmpty: React.FC<{ children: React.ReactNode; icon?: LucideIcon; className?: string }> = ({ children, icon: Icon = Inbox, className = '' }) => (
  <p className={`flex items-start gap-2 rounded-xl border border-dashed border-slate-300/90 bg-slate-900/[0.02] px-3 py-2.5 text-xs leading-relaxed text-slate-500 ${className}`}>
    <Icon size={14} className="mt-px shrink-0 text-slate-400" aria-hidden="true" />
    <span>{children}</span>
  </p>
);
