import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, useMotionValue, animate, useReducedMotion } from 'motion/react';

interface HoldToConfirmButtonProps {
  /** Runs once the hold completes (or immediately for assistive-technology activation). */
  onConfirm: () => void;
  children: React.ReactNode;
  /** Hold length in ms. */
  holdMs?: number;
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Press-and-hold confirmation for irreversible actions. A fill grows across
 * the button while it is held; letting go early drains it back. Keyboard
 * users hold Space or Enter the same way. Activation that does not come from
 * a pointer or key hold (screen-reader "click", switch access) confirms
 * directly, because this control only ever appears inside a confirmation
 * step that has already explained the consequence.
 */
export const HoldToConfirmButton: React.FC<HoldToConfirmButtonProps> = ({
  onConfirm,
  children,
  holdMs = 1100,
  icon,
  disabled,
  className = '',
  size = 'md'
}) => {
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const holding = useRef(false);
  const fired = useRef(false);
  const pointerOrKeyStarted = useRef(false);
  const [state, setState] = useState<'idle' | 'holding' | 'done'>('idle');
  const hintId = useId();

  const stop = () => controls.current?.stop();

  const complete = useCallback(() => {
    if (fired.current) return;
    fired.current = true;
    setState('done');
    onConfirm();
  }, [onConfirm]);

  const start = () => {
    if (disabled || fired.current) return;
    holding.current = true;
    pointerOrKeyStarted.current = true;
    setState('holding');
    stop();
    const remaining = (1 - progress.get()) * holdMs;
    controls.current = animate(progress, 1, {
      duration: (reduce ? Math.min(remaining, 500) : remaining) / 1000,
      ease: 'linear',
      onComplete: () => { if (holding.current) complete(); }
    });
  };

  const release = () => {
    if (!holding.current) return;
    holding.current = false;
    if (fired.current) return;
    setState('idle');
    stop();
    controls.current = animate(progress, 0, { duration: Math.max(0.18, progress.get() * 0.45), ease: [0.22, 1, 0.36, 1] });
  };

  useEffect(() => () => stop(), []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      start();
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
    }
  };
  const onKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      release();
      // Allow the next activation to be classified afresh
      window.setTimeout(() => { pointerOrKeyStarted.current = false; }, 0);
    }
  };

  const onClick = (e: React.MouseEvent) => {
    // detail === 0 means the click was synthesised (assistive technology), not a held pointer.
    if (e.detail === 0 && !pointerOrKeyStarted.current) complete();
  };

  const pad = size === 'sm' ? 'h-8 px-3 text-xs' : 'h-10 px-4 text-[13px]';

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        aria-describedby={hintId}
        onPointerDown={e => { if (e.button === 0) start(); }}
        onPointerUp={() => { release(); window.setTimeout(() => { pointerOrKeyStarted.current = false; }, 0); }}
        onPointerLeave={release}
        onPointerCancel={release}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        onClick={onClick}
        onContextMenu={e => e.preventDefault()}
        className={`relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold select-none whitespace-nowrap text-white bg-rose-600 disabled:opacity-55 transition-transform duration-150 ${
          state === 'holding' ? 'scale-[0.98]' : ''
        } ${pad} ${className}`}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 -z-10 origin-left bg-rose-800"
          style={{ scaleX: progress }}
        />
        {icon}
        {/* All three labels share one grid cell so the button never changes width */}
        <span className="grid">
          {(['idle', 'holding', 'done'] as const).map(s => (
            <span
              key={s}
              aria-hidden={s !== state}
              className={`col-start-1 row-start-1 text-center transition-[opacity,filter] duration-150 ${s === state ? 'opacity-100 blur-0' : 'opacity-0 blur-[2px]'}`}
            >
              {s === 'idle' ? children : s === 'holding' ? 'Keep holding…' : 'Confirmed'}
            </span>
          ))}
        </span>
      </button>
      <span id={hintId} className="sr-only">Press and hold to confirm. Release early to cancel.</span>
    </>
  );
};
