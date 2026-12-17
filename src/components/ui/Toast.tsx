import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { SPRING } from './motionTokens';

type ToastTone = 'success' | 'error' | 'info';

interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Optional follow-up action ("View record"). */
  action?: { label: string; onClick: () => void };
  /** ms; errors stay until dismissed. */
  duration?: number;
}

interface ToastItem extends ToastInput {
  id: number;
  tone: ToastTone;
}

interface ToastContextValue {
  notify: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * Confirmation messages for completed operations. Call `notify` only after
 * the operation has actually succeeded (or failed) — never on initiation.
 */
export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const seq = useRef(0);

  const dismiss = useCallback((id: number) => setToasts(t => t.filter(x => x.id !== id)), []);

  const notify = useCallback((input: ToastInput) => {
    const id = ++seq.current;
    setToasts(t => [...t.slice(-2), { ...input, id, tone: input.tone ?? 'success' }]);
  }, []);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div
        data-spatial-skip="" className="pointer-events-none fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-[60] flex flex-col items-center gap-2 md:inset-x-auto md:bottom-6 md:right-6 md:items-end"
        aria-live="polite"
        aria-relevant="additions"
      >
        <AnimatePresence initial={false}>
          {toasts.map(t => <ToastCard key={t.id} toast={t} onDismiss={dismiss} />)}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

const ToastCard: React.FC<{ toast: ToastItem; onDismiss: (id: number) => void }> = ({ toast, onDismiss }) => {
  const reduce = useReducedMotion();
  const duration = toast.duration ?? (toast.tone === 'error' ? 0 : 5200);
  const [paused, setPaused] = useState(false);
  // Swiped away: which way it leaves (0 when dismissed any other way).
  const [flung, setFlung] = useState(0);

  useEffect(() => {
    if (!duration || paused) return;
    const t = window.setTimeout(() => onDismiss(toast.id), duration);
    return () => window.clearTimeout(t);
  }, [duration, paused, onDismiss, toast.id]);

  const Icon = toast.tone === 'success' ? CheckCircle2 : toast.tone === 'error' ? AlertTriangle : Info;
  const iconTone = toast.tone === 'success' ? 'text-emerald-600 bg-emerald-50' : toast.tone === 'error' ? 'text-rose-600 bg-rose-50' : 'text-indigo-600 bg-indigo-50';

  return (
    <motion.div
      layout
      role={toast.tone === 'error' ? 'alert' : 'status'}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96, filter: 'blur(6px)' }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: SPRING.panel }}
      exit={reduce
        ? { opacity: 0 }
        : flung
          ? { opacity: 0, x: flung * 420, transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] } }
          : { opacity: 0, y: 8, scale: 0.97, filter: 'blur(4px)', transition: { duration: 0.16 } }}
      drag={reduce ? false : 'x'}
      dragSnapToOrigin
      dragElastic={0.55}
      onDragStart={() => setPaused(true)}
      onDragEnd={(_, info) => {
        setPaused(false);
        // A quick flick is enough; so is dragging it well across.
        if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) {
          setFlung(Math.sign(info.offset.x || info.velocity.x) || 1);
          requestAnimationFrame(() => onDismiss(toast.id));
        }
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="glass-float pointer-events-auto flex w-full max-w-sm touch-pan-y cursor-grab items-start gap-3 rounded-2xl p-3.5 pr-2.5 active:cursor-grabbing"
    >
      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${iconTone}`}>
        <Icon size={17} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-bold text-slate-900">{toast.title}</p>
        {toast.description && <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{toast.description}</p>}
        {toast.action && (
          <button
            type="button"
            onClick={() => { toast.action!.onClick(); onDismiss(toast.id); }}
            className="mt-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900"
          >
            {toast.action.label}
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="rounded-lg p-1 text-slate-400 hover:bg-slate-900/5 hover:text-slate-700"
        aria-label="Dismiss notification"
      >
        <X size={15} />
      </button>
    </motion.div>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  // Outside the provider (e.g. tests), notifications are a silent no-op.
  return ctx ?? { notify: () => undefined };
}
