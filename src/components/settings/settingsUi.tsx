import React, { useCallback, useRef, useState } from 'react';
import { Check, AlertTriangle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SPRING } from '../ui/motionTokens';

export const CARD = 'glass rounded-2xl p-5 sm:p-6';
export const CARD_HEADING = 'text-[15px] font-bold text-slate-900';
export const BODY = 'text-xs text-slate-600';
export const BTN_PRIMARY = 'inline-flex h-9 items-center justify-center gap-1.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed';
export const BTN_SECONDARY = 'inline-flex h-9 items-center justify-center gap-1.5 px-3.5 rounded-xl bg-white/80 hover:bg-white text-slate-800 ring-1 ring-inset ring-slate-900/[0.12] text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed';
export const BTN_DANGER = 'inline-flex h-9 items-center justify-center gap-1.5 px-3.5 rounded-xl bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200 hover:bg-rose-100 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed';
export const INPUT = 'w-full h-10 px-3 rounded-xl border border-slate-300/90 bg-white/90 text-[13px] text-slate-900 placeholder:text-slate-400 hover:border-slate-400/80 disabled:bg-slate-50 disabled:text-slate-500';

export const SettingsCard: React.FC<{ title: string; children: React.ReactNode; action?: React.ReactNode }> = ({ title, children, action }) => (
  <section className={CARD}>
    <div className="flex items-center justify-between gap-3 mb-4">
      <h3 className={CARD_HEADING}>{title}</h3>
      {action}
    </div>
    {children}
  </section>
);

export const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4 py-2.5 border-b border-slate-900/[0.06] last:border-0">
    <dt className="text-xs text-slate-500 sm:w-44 shrink-0">{label}</dt>
    <dd className="text-[13px] text-slate-900 font-medium min-w-0 break-words">{children}</dd>
  </div>
);

export const Notice: React.FC<{ tone?: 'info' | 'warn'; children: React.ReactNode }> = ({ tone = 'info', children }) => (
  <p className={`text-xs leading-relaxed rounded-xl px-3.5 py-2.5 ring-1 ${tone === 'warn' ? 'bg-amber-50/90 ring-amber-200 text-amber-950' : 'bg-slate-900/[0.035] ring-slate-900/[0.06] text-slate-600'}`}>
    {children}
  </p>
);

/**
 * Switch with a liquid knob: the leading edge travels first and the trailing
 * edge catches up, so the knob stretches in flight and settles round.
 */
export const Toggle: React.FC<{ id: string; label: string; description?: string; checked: boolean; disabled?: boolean; onChange: (v: boolean) => void }> = ({ id, label, description, checked, disabled, onChange }) => {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <label htmlFor={id} className="text-[13px] font-semibold text-slate-800">{label}</label>
        {description && <p className={`${BODY} mt-0.5`}>{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${checked ? 'bg-indigo-600 shadow-[inset_0_1px_2px_rgb(0_0_0/0.25)]' : 'bg-slate-300 shadow-[inset_0_1px_2px_rgb(0_0_0/0.12)]'}`}
      >
        <span className="sr-only">{checked ? 'On' : 'Off'}</span>
        <motion.span
          aria-hidden="true"
          className="absolute top-0.5 h-5 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)]"
          initial={false}
          animate={{ left: checked ? 22 : 2, right: checked ? 2 : 22 }}
          transition={reduce ? { duration: 0 } : {
            left: checked ? SPRING.trailing : SPRING.snappy,
            right: checked ? SPRING.snappy : SPRING.trailing
          }}
        />
      </button>
    </div>
  );
};

export const SaveStatus: React.FC<{ saved: boolean; error: string | null }> = ({ saved, error }) => (
  <div aria-live="polite" className="min-h-5">
    <AnimatePresence initial={false}>
      {saved && !error && (
        <motion.p
          key="saved"
          initial={{ opacity: 0, y: 4, filter: 'blur(3px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0 }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-500 text-white"><Check size={10} strokeWidth={3.5} /></span>
          Saved
        </motion.p>
      )}
    </AnimatePresence>
    {error && <p role="alert" className="text-xs text-rose-700 font-medium inline-flex items-center gap-1"><AlertTriangle size={12} /> {error} Your changes were not saved.</p>}
  </div>
);

/** Runs a save, tracking saving / saved / error for inline feedback. */
export function useSaveStatus() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const run = useCallback(async (fn: () => Promise<void>) => {
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      await fn();
      setSaved(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError((e as Error)?.message || 'Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  }, []);

  return { saving, saved, error, run };
}

export function formatDateTime(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export const StatusPill: React.FC<{ tone: 'green' | 'amber' | 'rose' | 'slate' | 'indigo'; children: React.ReactNode }> = ({ tone, children }) => {
  const cls = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200'
  }[tone];
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10.5px] font-bold uppercase tracking-wide ${cls}`}>{children}</span>;
};
