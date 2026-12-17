import React, { useCallback, useEffect, useId, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { POPOVER_VARIANTS } from './motionTokens';

export interface PopoverTriggerProps {
  ref: React.RefObject<HTMLButtonElement | null>;
  'aria-expanded': boolean;
  'aria-haspopup': 'menu' | 'dialog';
  'aria-controls': string;
  onClick: () => void;
}

interface PopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: (props: PopoverTriggerProps) => React.ReactNode;
  children: React.ReactNode;
  /** Horizontal edge the panel aligns to — also where it grows from. */
  align?: 'start' | 'end' | 'stretch';
  side?: 'bottom' | 'top';
  /** 'menu' enables arrow-key navigation between [role=menuitem] children. */
  role?: 'menu' | 'dialog';
  label?: string;
  className?: string;
  /** Classes for the positioned wrapper (e.g. to make the trigger full width). */
  wrapperClassName?: string;
  tone?: 'light' | 'ink';
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/**
 * Anchored popover that grows out of the control that opened it
 * (transform-origin follows `align` / `side`). Closes on outside click and
 * Escape, returns focus to its trigger, and supports arrow keys in menus.
 */
export const Popover: React.FC<PopoverProps> = ({
  open,
  onOpenChange,
  trigger,
  children,
  align = 'end',
  side = 'bottom',
  role = 'dialog',
  label,
  className = '',
  wrapperClassName = '',
  tone = 'light'
}) => {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();

  const close = useCallback((restoreFocus = true) => {
    onOpenChange(false);
    if (restoreFocus) window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, [onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) close(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close(true);
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    // Move focus into menus so arrow keys work straight away
    if (role === 'menu') {
      window.requestAnimationFrame(() => {
        const first = panelRef.current?.querySelector<HTMLElement>('[role="menuitem"]');
        first?.focus();
      });
    }
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close, role]);

  const onPanelKeyDown = (e: React.KeyboardEvent) => {
    if (role !== 'menu' || !panelRef.current) return;
    const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    if (items.length === 0) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === 'Tab') { close(false); }
  };

  const originX = align === 'end' ? 'right' : align === 'start' ? 'left' : 'center';
  const originY = side === 'bottom' ? 'top' : 'bottom';
  const position = `${side === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2'} ${
    align === 'end' ? 'right-0' : align === 'start' ? 'left-0' : 'left-0 right-0'
  }`;
  const surface = tone === 'ink'
    ? 'glass-ink text-slate-100 rounded-xl'
    : 'glass-float text-slate-800 rounded-2xl';

  return (
    <div ref={wrapperRef} className={`relative ${wrapperClassName}`}>
      {trigger({
        ref: triggerRef,
        'aria-expanded': open,
        'aria-haspopup': role,
        'aria-controls': id,
        onClick: () => onOpenChange(!open)
      })}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id={id}
            role={role}
            aria-label={label}
            data-spatial-scope=""
            onKeyDown={onPanelKeyDown}
            initial={reduce ? { opacity: 0 } : POPOVER_VARIANTS.initial}
            animate={reduce ? { opacity: 1 } : POPOVER_VARIANTS.animate}
            exit={reduce ? { opacity: 0 } : POPOVER_VARIANTS.exit}
            style={{ transformOrigin: `${originY} ${originX}` }}
            className={`absolute z-50 ${position} max-w-[calc(100vw-1.5rem)] overflow-hidden ${surface} ${className}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/** Consistent menu row for use inside a role="menu" Popover. */
export const MenuItem: React.FC<{
  icon?: React.ReactNode;
  children: React.ReactNode;
  onSelect: () => void;
  tone?: 'default' | 'danger' | 'ink';
  description?: string;
  trailing?: React.ReactNode;
  selected?: boolean;
}> = ({ icon, children, onSelect, tone = 'default', description, trailing, selected }) => (
  <button
    type="button"
    role="menuitem"
    tabIndex={-1}
    onClick={onSelect}
    aria-current={selected || undefined}
    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-semibold transition-colors outline-offset-[-2px] ${
      tone === 'danger'
        ? 'text-rose-700 hover:bg-rose-50 focus:bg-rose-50'
        : tone === 'ink'
        ? `${selected ? 'bg-white/10 text-white' : 'text-slate-200'} hover:bg-white/10 hover:text-white focus:bg-white/10`
        : `${selected ? 'bg-indigo-50 text-indigo-800' : 'text-slate-700'} hover:bg-slate-900/[0.05] focus:bg-slate-900/[0.05]`
    }`}
  >
    {icon && <span className="shrink-0 opacity-80">{icon}</span>}
    <span className="min-w-0 flex-1">
      <span className="block truncate">{children}</span>
      {description && <span className="block truncate text-[11px] font-medium opacity-70">{description}</span>}
    </span>
    {trailing}
  </button>
);
