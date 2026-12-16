import React, { useState } from 'react';
import { Loader2, ArrowUpRight } from 'lucide-react';

interface DemoAccountsPanelProps {
  onSelectDemo: (email: string) => void | Promise<void>;
  /** True while a sign-in is in progress. */
  busy?: boolean;
}

const DEMO_ACCOUNTS = [
  { email: 'rajesh.sharma@sharmaeng.in', name: 'Rajesh Sharma', detail: 'Private limited', state: 'Setup complete', tone: 'text-teal-300' },
  { email: 'incomplete@enterprise.com', name: 'Amit Patel', detail: 'Setup half-done', state: 'Resumes setup', tone: 'text-amber-300' },
  { email: 'priya.salaried@gmail.com', name: 'Priya Nair', detail: 'Salaried individual', state: 'Personal tax', tone: 'text-indigo-300' }
];

/** One-click demonstration accounts (signs in immediately with the demo password). */
export const DemoAccountsPanel: React.FC<DemoAccountsPanelProps> = ({ onSelectDemo, busy }) => {
  const [chosen, setChosen] = useState<string | null>(null);

  return (
    <div className="mt-7 border-t border-white/10 pt-6">
      <p className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.09em] text-slate-400">
        <span>Try a demo account</span>
        <span className="font-semibold normal-case tracking-normal text-slate-500">Signs in with one click</span>
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {DEMO_ACCOUNTS.map(acc => {
          const loading = busy && chosen === acc.email;
          return (
            <button
              key={acc.email}
              type="button"
              disabled={busy}
              onClick={() => { setChosen(acc.email); void onSelectDemo(acc.email); }}
              aria-label={`Sign in as ${acc.name}, ${acc.detail}`}
              className="group relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left transition-[border-color,background-color,transform] duration-150 hover:border-teal-300/40 hover:bg-white/[0.08] active:scale-[0.98] disabled:cursor-wait sm:flex-col sm:items-start sm:gap-2"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400/40 to-teal-400/30 text-[11px] font-bold text-white ring-1 ring-white/15">
                {loading ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : acc.name.split(' ').map(w => w[0]).join('')}
              </span>
              <span className="min-w-0 sm:w-full">
                <span className="block truncate text-[12.5px] font-bold text-white">{acc.name}</span>
                <span className="block truncate text-[11px] text-slate-400">{acc.detail}</span>
                <span className={`block truncate text-[11px] font-semibold ${acc.tone}`}>{loading ? 'Signing in…' : acc.state}</span>
              </span>
              <ArrowUpRight size={14} className="ml-auto shrink-0 text-slate-500 transition-colors group-hover:text-teal-300 sm:absolute sm:right-2.5 sm:top-2.5" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
