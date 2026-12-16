import React, { useCallback, useRef, useState } from 'react';
import { Check, AlertTriangle } from 'lucide-react';

export const CARD = 'bg-white rounded-xl border border-slate-200 p-5 shadow-2xs';
export const CARD_HEADING = 'text-xs font-bold text-slate-900 uppercase tracking-wider font-mono';
export const BODY = 'text-xs text-slate-600';
export const BTN_PRIMARY = 'px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed';
export const BTN_SECONDARY = 'px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed';
export const BTN_DANGER = 'px-3 py-2 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed';
export const INPUT = 'w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-50 disabled:text-slate-500';

export const SettingsCard: React.FC<{ title: string; children: React.ReactNode; action?: React.ReactNode }> = ({ title, children, action }) => (
  <section className={CARD}>
    <div className="flex items-center justify-between gap-3 mb-3">
      <h3 className={CARD_HEADING}>{title}</h3>
      {action}
    </div>
    {children}
  </section>
);

export const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4 py-2 border-b border-slate-100 last:border-0">
    <dt className="text-xs text-slate-500 sm:w-44 shrink-0">{label}</dt>
    <dd className="text-xs text-slate-900 font-medium min-w-0 break-words">{children}</dd>
  </div>
);

export const Notice: React.FC<{ tone?: 'info' | 'warn'; children: React.ReactNode }> = ({ tone = 'info', children }) => (
  <p className={`text-xs rounded-lg border px-3 py-2 ${tone === 'warn' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
    {children}
  </p>
);

export const Toggle: React.FC<{ id: string; label: string; description?: string; checked: boolean; disabled?: boolean; onChange: (v: boolean) => void }> = ({ id, label, description, checked, disabled, onChange }) => (
  <div className="flex items-start justify-between gap-4 py-2">
    <div className="min-w-0">
      <label htmlFor={id} className="text-xs font-semibold text-slate-800">{label}</label>
      {description && <p className={`${BODY} mt-0.5`}>{description}</p>}
    </div>
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 w-9 h-5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed ${checked ? 'bg-indigo-600' : 'bg-slate-300'}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-4' : ''}`} />
    </button>
  </div>
);

export const SaveStatus: React.FC<{ saved: boolean; error: string | null }> = ({ saved, error }) => (
  <div aria-live="polite" className="min-h-4">
    {saved && !error && <p className="text-xs text-emerald-700 font-medium inline-flex items-center gap-1"><Check size={12} /> Saved</p>}
    {error && <p role="alert" className="text-xs text-rose-600 font-medium inline-flex items-center gap-1"><AlertTriangle size={12} /> {error}</p>}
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
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wide ${cls}`}>{children}</span>;
};
