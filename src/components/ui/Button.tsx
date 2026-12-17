import React, { forwardRef, useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, type MotionValue } from 'motion/react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useMagnetic } from './useMagnetic';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger' | 'danger-soft' | 'ink';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonStatus = 'idle' | 'pending' | 'success' | 'error';

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  secondary: 'bg-white/85 hover:bg-white text-slate-800 border border-slate-300/90 hover:border-slate-400/80 shadow-2xs',
  soft: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200/80',
  ghost: 'text-slate-700 hover:text-slate-900 hover:bg-slate-900/[0.05]',
  danger: 'bg-rose-600 hover:bg-rose-700 text-white',
  'danger-soft': 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200',
  ink: 'bg-slate-900 hover:bg-slate-800 text-white'
};

const SIZE: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 gap-1.5 text-xs rounded-lg',
  md: 'h-10 px-4 gap-2 text-[13px] rounded-xl',
  lg: 'h-12 px-5 gap-2 text-sm rounded-xl'
};

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra = ''): string {
  return `relative inline-flex items-center justify-center font-semibold select-none transition-[background-color,border-color,color,box-shadow,transform,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] enabled:active:scale-[0.97] aria-disabled:active:scale-100 disabled:opacity-55 aria-disabled:opacity-55 ${VARIANT[variant]} ${SIZE[size]} ${extra}`;
}

type NativeButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>;

export interface ButtonProps extends NativeButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  children?: React.ReactNode;
  /** Drives the in-place morph: idle → pending → success / error. */
  status?: ButtonStatus;
  pendingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  errorLabel?: React.ReactNode;
  /** 0–1 for operations with real, measurable progress; omit for indeterminate work. */
  progress?: number;
  /** Subtle pull toward the pointer on desktop. Use only for a screen's main action. */
  magnetic?: boolean;
  /**
   * Why the action is unavailable. When set together with `disabled`, the
   * button stays focusable and the reason is announced and shown on hover,
   * focus and tap, instead of leaving an unexplained dead control.
   */
  disabledReason?: string;
  fullWidth?: boolean;
}

/** Animated check that draws itself. */
const DrawnCheck: React.FC<{ size?: number }> = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <motion.path
      d="M5 12.5l4.5 4.5L19 7.5"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
    />
  </svg>
);

const layer = (active: boolean) =>
  `col-start-1 row-start-1 inline-flex items-center justify-center gap-[inherit] transition-[opacity,filter,transform] duration-200 ease-out ${
    active ? 'opacity-100 blur-0 translate-y-0' : 'opacity-0 blur-[3px] translate-y-1 pointer-events-none'
  }`;

interface MagnetBinding {
  ref: React.MutableRefObject<HTMLButtonElement | null>;
  x: MotionValue<number>;
  y: MotionValue<number>;
  labelX: MotionValue<number>;
  labelY: MotionValue<number>;
}

const ButtonBase = forwardRef<HTMLButtonElement, ButtonProps & { magnet?: MagnetBinding }>(function ButtonBase(
  {
    variant = 'primary',
    size = 'md',
    leadingIcon,
    trailingIcon,
    children,
    status = 'idle',
    pendingLabel,
    successLabel,
    errorLabel,
    progress,
    magnetic = false,
    disabledReason,
    fullWidth,
    className = '',
    disabled,
    onClick,
    type = 'button',
    magnet,
    ...rest
  },
  forwardedRef
) {
  const hintId = useId();
  const [hintOpen, setHintOpen] = useState(false);

  const setRefs = useCallback((node: HTMLButtonElement | null) => {
    if (magnet) magnet.ref.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }, [forwardedRef, magnet]);
  void magnetic;

  const explainedDisabled = !!disabled && !!disabledReason;
  const busy = status === 'pending';
  const effectiveVariant: ButtonVariant = status === 'success' && (variant === 'primary' || variant === 'ink') ? 'primary' : variant;
  const successTint = status === 'success' && (variant === 'primary' || variant === 'ink') ? '!bg-emerald-600 hover:!bg-emerald-600' : '';
  const errorTint = status === 'error' && (variant === 'primary' || variant === 'ink') ? '!bg-rose-600 hover:!bg-rose-600' : '';

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (explainedDisabled) {
      e.preventDefault();
      setHintOpen(o => !o);
      return;
    }
    if (busy) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  const idleContent = (
    <>
      {leadingIcon}
      {children !== undefined && children !== null && <span>{children}</span>}
      {trailingIcon}
    </>
  );

  return (
    <span className={`relative ${fullWidth ? 'flex w-full' : 'inline-flex'} group/btn`}>
      <motion.button
        ref={setRefs}
        type={type}
        style={magnet ? { x: magnet.x, y: magnet.y } : undefined}
        className={`${buttonClasses(effectiveVariant, size, `${fullWidth ? 'w-full' : ''} ${successTint} ${errorTint} ${className}`)}`}
        disabled={disabled && !explainedDisabled}
        aria-disabled={explainedDisabled || busy || undefined}
        aria-busy={busy || undefined}
        aria-describedby={explainedDisabled ? hintId : rest['aria-describedby']}
        onClick={handleClick}
        onBlur={() => setHintOpen(false)}
        {...rest}
      >
        {/* Indeterminate progress sweeps through the same surface */}
        {busy && progress === undefined && (
          <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
            <span className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-[myca-btn-sweep_1.1s_ease-in-out_infinite]" />
          </span>
        )}
        {busy && progress !== undefined && (
          <span className="pointer-events-none absolute inset-x-1.5 bottom-1 h-[3px] rounded-full bg-white/25 overflow-hidden" aria-hidden="true">
            <motion.span
              className="block h-full rounded-full bg-white/90 origin-left"
              animate={{ scaleX: Math.max(0.02, Math.min(1, progress)) }}
              transition={{ type: 'spring', stiffness: 200, damping: 30 }}
            />
          </span>
        )}

        <motion.span
          className="relative grid items-center justify-items-center gap-[inherit]"
          style={magnet ? { x: magnet.labelX, y: magnet.labelY } : undefined}
        >
          <span className={layer(status === 'idle')} aria-hidden={status !== 'idle'}>{idleContent}</span>
          {(pendingLabel !== undefined || busy) && (
            <span className={layer(busy)} aria-hidden={!busy}>
              <Loader2 size={size === 'sm' ? 13 : 15} className="animate-spin shrink-0" aria-hidden="true" />
              <span>{pendingLabel ?? children}</span>
            </span>
          )}
          {(successLabel !== undefined || status === 'success') && (
            <span className={layer(status === 'success')} aria-hidden={status !== 'success'}>
              {status === 'success' ? <DrawnCheck size={size === 'sm' ? 13 : 15} /> : <span className="w-[15px]" />}
              <span>{successLabel ?? children}</span>
            </span>
          )}
          {(errorLabel !== undefined || status === 'error') && (
            <span className={layer(status === 'error')} aria-hidden={status !== 'error'}>
              <AlertTriangle size={size === 'sm' ? 13 : 15} className="shrink-0" aria-hidden="true" />
              <span>{errorLabel ?? children}</span>
            </span>
          )}
        </motion.span>
      </motion.button>

      {/* Live announcement of state changes for assistive technology */}
      <span className="sr-only" aria-live="polite">
        {status === 'pending' ? (typeof pendingLabel === 'string' ? pendingLabel : 'Working') : status === 'success' ? (typeof successLabel === 'string' ? successLabel : 'Done') : status === 'error' ? (typeof errorLabel === 'string' ? errorLabel : 'Failed') : ''}
      </span>

      {explainedDisabled && (
        <span
          id={hintId}
          role="tooltip"
          className={`pointer-events-none absolute left-1/2 top-full z-30 mt-2 w-max max-w-[16rem] -translate-x-1/2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium leading-snug text-white shadow-lg whitespace-normal text-center transition-[opacity,transform] duration-150 ${
            hintOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 group-hover/btn:opacity-100 group-hover/btn:translate-y-0 group-focus-within/btn:opacity-100 group-focus-within/btn:translate-y-0'
          }`}
        >
          {disabledReason}
        </span>
      )}
    </span>
  );
});

/** Only magnetic buttons pay for the pointer springs. */
const MagneticButton = forwardRef<HTMLButtonElement, ButtonProps>(function MagneticButton(props, ref) {
  const m = useMagnetic<HTMLButtonElement>(true);
  return <ButtonBase {...props} ref={ref} magnet={m} />;
});

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  return props.magnetic ? <MagneticButton {...props} ref={ref} /> : <ButtonBase {...props} ref={ref} />;
});

export interface AsyncButtonProps extends Omit<ButtonProps, 'status' | 'onClick'> {
  /** The real operation. Success is shown only after this resolves. */
  onAction: () => Promise<unknown>;
  /** How long the success state stays before returning to idle. 0 keeps it. */
  successDuration?: number;
  onError?: (error: unknown) => void;
}

/**
 * A button that morphs in place through pending → success, or back to a
 * usable state with an error, based on the actual outcome of `onAction`.
 */
export const AsyncButton = forwardRef<HTMLButtonElement, AsyncButtonProps>(function AsyncButton(
  { onAction, successDuration = 1800, onError, ...props },
  ref
) {
  const [status, setStatus] = useState<ButtonStatus>('idle');
  const timer = useRef<number | undefined>(undefined);
  const mounted = useRef(true);

  useEffect(() => () => {
    mounted.current = false;
    window.clearTimeout(timer.current);
  }, []);

  const run = async () => {
    if (status === 'pending') return;
    window.clearTimeout(timer.current);
    setStatus('pending');
    try {
      await onAction();
      if (!mounted.current) return;
      setStatus('success');
      if (successDuration > 0) {
        timer.current = window.setTimeout(() => mounted.current && setStatus('idle'), successDuration);
      }
    } catch (err) {
      if (!mounted.current) return;
      setStatus('error');
      onError?.(err);
      timer.current = window.setTimeout(() => mounted.current && setStatus('idle'), 2600);
    }
  };

  return <Button ref={ref} {...props} status={status} onClick={() => void run()} />;
});
