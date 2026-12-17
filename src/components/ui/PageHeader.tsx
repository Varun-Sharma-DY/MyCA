import React from 'react';

interface PageHeaderProps {
  /** Short context line above the title (the section of the product). */
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Small factual chips next to the eyebrow (entity, period, ID...). */
  meta?: React.ReactNode;
  /** Right-aligned actions. Put at most one primary (filled) button here. */
  actions?: React.ReactNode;
  children?: React.ReactNode;
  id?: string;
}

/**
 * The one page-title pattern used across the workspace, so every section
 * opens with the same hierarchy: context, title, purpose, then actions.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, eyebrowIcon, title, description, meta, actions, children, id }) => (
  <header id={id} className="page-glow flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div className="min-w-0">
      {(eyebrow || meta) && (
        <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {eyebrow && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-indigo-700">
              {eyebrowIcon && <span className="text-teal-600" aria-hidden="true">{eyebrowIcon}</span>}
              {eyebrow}
            </span>
          )}
          {eyebrow && meta && <span className="h-3 w-px bg-slate-300" aria-hidden="true" />}
          {meta}
        </div>
      )}
      <h1 className="text-[1.6rem] leading-[1.15] sm:text-[2rem] font-semibold text-slate-900">{title}</h1>
      {description && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">{description}</p>}
      {children}
    </div>
    {/* The primary action is last in markup (right-most on wide screens); on
        narrow screens it moves to the front so it is never pushed below the fold. */}
    {actions && <div className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:justify-end max-lg:[&>*:last-child]:order-first">{actions}</div>}
  </header>
);

/** A factual chip for PageHeader meta. */
export const MetaChip: React.FC<{ children: React.ReactNode; mono?: boolean; title?: string }> = ({ children, mono, title }) => (
  <span
    title={title}
    className={`inline-flex items-center gap-1 rounded-md bg-white/70 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-inset ring-slate-900/[0.08] ${mono ? 'font-mono' : ''}`}
  >
    {children}
  </span>
);

/** Section heading used inside pages (below the page title). */
export const SectionHeading: React.FC<{
  title: React.ReactNode;
  icon?: React.ReactNode;
  count?: number;
  countLabel?: string;
  countTone?: 'default' | 'danger' | 'warn' | 'info';
  action?: React.ReactNode;
  description?: React.ReactNode;
  id?: string;
}> = ({ title, icon, count, countLabel, countTone = 'default', action, description, id }) => {
  const tone = {
    default: 'bg-slate-900/[0.06] text-slate-700',
    danger: 'bg-rose-100 text-rose-800',
    warn: 'bg-amber-100 text-amber-900',
    info: 'bg-violet-100 text-violet-800'
  }[countTone];
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {icon && <span className="text-slate-500" aria-hidden="true">{icon}</span>}
          <h2 id={id} className="text-lg font-semibold text-slate-900">{title}</h2>
          {count !== undefined && (
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${tone}`}>
              {count}{countLabel ? ` ${countLabel}` : ''}
            </span>
          )}
        </div>
        {description && <p className="mt-0.5 text-xs text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
};
