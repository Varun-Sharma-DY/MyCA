import React from 'react';

interface DemoAccountsPanelProps {
  onSelectDemo: (email: string) => void;
}

export const DemoAccountsPanel: React.FC<DemoAccountsPanelProps> = ({ onSelectDemo }) => {
  return (
    <div className="mt-6 pt-5 border-t border-slate-700/70">
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 font-mono">
        Demo Test Accounts (One-Click):
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => onSelectDemo('rajesh.sharma@sharmaeng.in')}
          className="p-2 rounded-lg bg-slate-900/90 border border-slate-700 hover:border-indigo-400 text-left transition-colors group"
        >
          <p className="text-[11px] font-semibold text-white group-hover:text-indigo-300 truncate">
            Rajesh Sharma
          </p>
          <p className="text-[9px] text-emerald-400">Pvt Ltd • Complete</p>
        </button>

        <button
          type="button"
          onClick={() => onSelectDemo('incomplete@enterprise.com')}
          className="p-2 rounded-lg bg-slate-900/90 border border-slate-700 hover:border-indigo-400 text-left transition-colors group"
        >
          <p className="text-[11px] font-semibold text-white group-hover:text-indigo-300 truncate">
            Amit Patel
          </p>
          <p className="text-[9px] text-amber-400">Incomplete • Resume</p>
        </button>

        <button
          type="button"
          onClick={() => onSelectDemo('priya.salaried@gmail.com')}
          className="p-2 rounded-lg bg-slate-900/90 border border-slate-700 hover:border-indigo-400 text-left transition-colors group"
        >
          <p className="text-[11px] font-semibold text-white group-hover:text-indigo-300 truncate">
            Priya Nair
          </p>
          <p className="text-[9px] text-indigo-400">Salaried Individual</p>
        </button>
      </div>
    </div>
  );
};
