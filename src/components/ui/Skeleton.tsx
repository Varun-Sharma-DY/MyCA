import React from 'react';

/** A single shimmering block. Give it the size of what it stands in for. */
export const Skeleton: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <span aria-hidden="true" className={`skeleton block ${className}`} style={style} />
);

/** Lines of text; the last one is shorter, like a real paragraph. */
export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({ lines = 3, className = '' }) => (
  <span aria-hidden="true" className={`block space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className="h-3" style={{ width: i === lines - 1 ? '62%' : `${92 - i * 6}%` }} />
    ))}
  </span>
);

/** Card-shaped placeholder that reserves the height of the card it precedes. */
export const SkeletonCard: React.FC<{ className?: string; lines?: number; withHeader?: boolean }> = ({ className = '', lines = 3, withHeader = true }) => (
  <div aria-hidden="true" className={`glass rounded-2xl p-5 ${className}`}>
    {withHeader && (
      <div className="flex items-center justify-between mb-4">
        <Skeleton className="h-3.5 w-28" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    )}
    <SkeletonText lines={lines} />
  </div>
);

/** A stack of list-row placeholders. */
export const SkeletonList: React.FC<{ rows?: number; className?: string }> = ({ rows = 4, className = '' }) => (
  <div aria-hidden="true" className={`space-y-3 ${className}`}>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="glass rounded-2xl p-4 flex items-center gap-4">
        <Skeleton className="h-11 w-11 rounded-xl shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5" style={{ width: `${70 - (i % 3) * 12}%` }} />
          <Skeleton className="h-3" style={{ width: `${45 - (i % 2) * 10}%` }} />
        </div>
        <Skeleton className="h-7 w-20 rounded-lg shrink-0 hidden sm:block" />
      </div>
    ))}
  </div>
);

interface RevealProps {
  loading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
  /** Announced to screen readers while loading. */
  label?: string;
  className?: string;
}

/**
 * Skeleton handoff: while loading, the skeleton holds the space; when data
 * arrives the real content is revealed through a travelling mask, as if the
 * shimmer itself uncovered it, instead of an abrupt swap.
 */
export const Reveal: React.FC<RevealProps> = ({ loading, skeleton, children, label = 'Loading', className = '' }) => {
  // The mask is only needed while the reveal runs; dropping it afterwards
  // keeps popovers and focus rings inside the content from being clipped.
  // Content that was never loading (cached) simply appears with the page fade.
  const [revealing, setRevealing] = React.useState(loading);
  React.useEffect(() => { if (loading) setRevealing(true); }, [loading]);

  if (loading) {
    return (
      <div className={className} role="status" aria-live="polite">
        <span className="sr-only">{label}</span>
        {skeleton}
      </div>
    );
  }
  return (
    <div
      className={`${revealing ? 'reveal-from-skeleton' : ''} ${className}`}
      onAnimationEnd={e => { if (e.target === e.currentTarget) setRevealing(false); }}
    >
      {children}
    </div>
  );
};
