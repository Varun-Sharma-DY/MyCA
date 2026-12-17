import React, { forwardRef, useId } from 'react';

/*
 * Once one tooltip has appeared, moving to a neighbouring control shows its
 * tooltip at once, without the intent delay or the grow-in (that is how a
 * toolbar is read). The "warm" state ends shortly after leaving the tooltips.
 */
if (typeof document !== 'undefined') {
  const root = document.documentElement;
  let warmTimer: number | undefined;
  let showTimer: number | undefined;
  document.addEventListener('pointerover', e => {
    if (!(e.target instanceof Element) || !e.target.closest('.tip-root')) return;
    window.clearTimeout(warmTimer);
    if (!root.hasAttribute('data-tips-warm')) {
      window.clearTimeout(showTimer);
      showTimer = window.setTimeout(() => root.setAttribute('data-tips-warm', ''), 420);
    }
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const from = e.target instanceof Element ? e.target.closest('.tip-root') : null;
    const to = e.relatedTarget instanceof Element ? e.relatedTarget.closest('.tip-root') : null;
    if (!from || to) return;
    window.clearTimeout(showTimer);
    warmTimer = window.setTimeout(() => root.removeAttribute('data-tips-warm'), 500);
  }, { passive: true });
}

interface TooltipProps {
  label: string;
  children: React.ReactElement<{ 'aria-describedby'?: string }>;
  side?: 'top' | 'bottom' | 'right';
  className?: string;
}

/**
 * Lightweight tooltip for compact controls. Appears on hover and on keyboard
 * focus after a short delay, and is linked with aria-describedby so screen
 * readers hear it too. Pure CSS: no listeners, no layout work.
 */
export const Tooltip: React.FC<TooltipProps> = ({ label, children, side = 'bottom', className = '' }) => {
  const id = useId();
  const pos = side === 'top'
    ? 'bottom-full mb-2 left-1/2 -translate-x-1/2'
    : side === 'right'
    ? 'left-full ml-2.5 top-1/2 -translate-y-1/2'
    : 'top-full mt-2 left-1/2 -translate-x-1/2';
  return (
    <span className={`tip-root relative inline-flex ${className}`}>
      {React.cloneElement(children, { 'aria-describedby': id })}
      <span
        id={id}
        role="tooltip"
        data-side={side}
        className={`tip-bubble pointer-events-none absolute z-50 ${pos} w-max max-w-[14rem] rounded-md bg-slate-900/95 px-2 py-1 text-[11px] font-semibold leading-snug text-white shadow-lg`}
      >
        {label}
      </span>
    </span>
  );
};

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon: React.ReactNode;
  tooltipSide?: 'top' | 'bottom' | 'right';
  tone?: 'light' | 'ink';
  /** Small dot or count in the corner (e.g. unread notifications). */
  badge?: React.ReactNode;
}

/** Square icon control with a visible tooltip and an accessible name. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, tooltipSide = 'bottom', tone = 'light', badge, className = '', ...rest },
  ref
) {
  return (
    <Tooltip label={label} side={tooltipSide}>
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-xl transition-[background-color,color,transform] duration-150 active:scale-95 ${
          tone === 'ink'
            ? 'text-slate-300 hover:text-white hover:bg-white/10'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-900/[0.06]'
        } ${className}`}
        {...rest}
      >
        {icon}
        {badge}
      </button>
    </Tooltip>
  );
});
