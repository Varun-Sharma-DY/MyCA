import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { useLiquidIndicator } from './useLiquidIndicator';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  count?: number;
  /** Colours only the count; meaning is always carried by the label too. */
  countTone?: 'default' | 'danger' | 'warn';
  disabled?: boolean;
  /** Shown as the tab's tooltip / accessible description (e.g. why it is locked). */
  hint?: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  /** pill: glass track with a raised selection. underline: section tabs. ink: on dark surfaces. */
  variant?: 'pill' | 'underline' | 'ink';
  size?: 'sm' | 'md';
  /** Adds a check mark to the selected option, so selection never relies on colour alone. */
  showCheck?: boolean;
  fullWidth?: boolean;
  className?: string;
  /** id prefix used to link tabs to their panel (aria-controls). */
  idPrefix?: string;
}

/**
 * Tabs / segmented filter with a liquid-glide selection indicator, roving
 * tab index and arrow-key navigation. Scrolls horizontally on narrow
 * screens instead of overflowing the page.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  variant = 'pill',
  size = 'md',
  showCheck = false,
  fullWidth = false,
  className = '',
  idPrefix
}: SegmentedControlProps<T>) {
  const liquid = useLiquidIndicator(value, 'x');
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [fade, setFade] = useState<{ left: boolean; right: boolean }>({ left: false, right: false });

  // Soft edge fades tell the user there are more options to scroll to.
  useEffect(() => {
    const sc = scrollerRef.current;
    if (!sc) return;
    const update = () => {
      const left = sc.scrollLeft > 2;
      const right = sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 2;
      setFade(f => (f.left === left && f.right === right ? f : { left, right }));
    };
    update();
    sc.addEventListener('scroll', update, { passive: true });
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    ro?.observe(sc);
    return () => { sc.removeEventListener('scroll', update); ro?.disconnect(); };
  }, []);

  // Keep the selected option in view when the track scrolls horizontally.
  // Only this track scrolls — never the page — so returning to a page keeps
  // its restored scroll position.
  useEffect(() => {
    const sc = scrollerRef.current;
    const el = buttons.current.get(value);
    if (!sc || !el || sc.scrollWidth <= sc.clientWidth + 1) return;
    const s = sc.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const pad = 16;
    const delta = r.left < s.left ? r.left - s.left - pad : r.right > s.right ? r.right - s.right + pad : 0;
    if (delta) sc.scrollBy({ left: delta, behavior: reduce ? 'auto' : 'smooth' });
  }, [value, reduce]);

  const enabled = options.filter(o => !o.disabled);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = enabled.findIndex(o => o.value === value);
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % enabled.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = enabled.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const v = enabled[next].value;
    onChange(v);
    buttons.current.get(v)?.focus();
  };

  const track = {
    pill: 'glass rounded-xl p-1 gap-0.5',
    underline: 'gap-1 border-b border-slate-200/90',
    ink: 'rounded-xl p-1 gap-0.5 bg-slate-950/60 border border-white/10'
  }[variant];

  const pad = size === 'sm' ? 'h-8 px-2.5 text-xs' : variant === 'underline' ? 'h-11 px-3.5 text-xs' : 'h-9 px-3 text-xs';

  return (
    <div
      ref={scrollerRef}
      className={`${fullWidth ? 'w-full' : 'max-w-full'} overflow-x-auto scrollbar-none ${className}`}
      style={fade.left || fade.right ? {
        WebkitMaskImage: `linear-gradient(to right, ${fade.left ? 'transparent, black 28px' : 'black'}, ${fade.right ? 'black calc(100% - 28px), transparent' : 'black'})`,
        maskImage: `linear-gradient(to right, ${fade.left ? 'transparent, black 28px' : 'black'}, ${fade.right ? 'black calc(100% - 28px), transparent' : 'black'})`
      } : undefined}
    >
      <div
        ref={liquid.containerRef as React.RefObject<HTMLDivElement>}
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className={`relative isolate flex ${fullWidth ? 'w-full' : 'w-max'} ${track}`}
      >
        {/* The liquid indicator */}
        <motion.span
          aria-hidden="true"
          className={`absolute -z-10 ${
            variant === 'underline'
              ? 'bottom-[-1px] h-[2.5px] rounded-full bg-indigo-600'
              : variant === 'ink'
              ? 'rounded-lg bg-indigo-600 shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_6px_16px_-6px_oklch(0.49_0.16_262/0.8)]'
              : 'rounded-lg bg-white shadow-[0_1px_0_rgb(255_255_255)_inset,0_0_0_1px_rgb(30_48_110/0.1),0_2px_6px_-1px_rgb(20_34_78/0.14)]'
          }`}
          style={
            variant === 'underline'
              ? { left: liquid.start, width: liquid.size, opacity: liquid.ready }
              : { left: liquid.start, width: liquid.size, top: liquid.crossStart, height: liquid.crossSize, opacity: liquid.ready }
          }
        />

        {options.map(opt => {
          const selected = opt.value === value;
          const countCls = opt.countTone === 'danger' && (opt.count ?? 0) > 0
            ? 'bg-rose-100 text-rose-700'
            : opt.countTone === 'warn' && (opt.count ?? 0) > 0
            ? 'bg-amber-100 text-amber-800'
            : variant === 'ink'
            ? selected ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-300'
            : selected ? 'bg-slate-900/[0.07] text-slate-800' : 'bg-slate-900/[0.05] text-slate-500';
          return (
            <button
              key={opt.value}
              ref={el => {
                liquid.register(opt.value)(el);
                if (el) buttons.current.set(opt.value, el); else buttons.current.delete(opt.value);
              }}
              id={idPrefix ? `${idPrefix}-tab-${opt.value}` : undefined}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={idPrefix ? `${idPrefix}-panel` : undefined}
              aria-disabled={opt.disabled || undefined}
              title={opt.hint}
              tabIndex={selected ? 0 : -1}
              disabled={opt.disabled}
              onClick={() => !opt.disabled && onChange(opt.value)}
              className={`relative inline-flex ${fullWidth ? 'flex-1' : ''} items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-semibold transition-colors duration-150 disabled:opacity-45 ${pad} ${
                variant === 'ink'
                  ? selected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  : variant === 'underline'
                  ? selected ? 'text-indigo-800' : 'text-slate-500 hover:text-slate-900'
                  : selected ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {showCheck && (
                <span className={`inline-flex overflow-hidden transition-[width,opacity] duration-200 ${selected ? 'w-3.5 opacity-100' : 'w-0 opacity-0'}`} aria-hidden="true">
                  <Check size={13} strokeWidth={3} />
                </span>
              )}
              {opt.icon}
              <span className={selected ? 'font-bold' : ''}>{opt.label}</span>
              {opt.count !== undefined && (
                <span className={`min-w-[1.35rem] rounded-full px-1.5 py-px text-[10px] font-bold tabular-nums leading-4 ${countCls}`}>
                  {opt.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
