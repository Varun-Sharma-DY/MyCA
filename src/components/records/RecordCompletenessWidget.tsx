import React from 'react';
import { RecordPeriod } from '../../types';
import { 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  FileText, 
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { RollingNumber } from '../ui/RollingNumber';
import { formatDate } from '../../utils/dates';

interface RecordCompletenessWidgetProps {
  periods: RecordPeriod[];
  selectedPeriod: RecordPeriod;
  onSelectPeriod: (p: RecordPeriod) => void;
  completeness: {
    percentage: number;
    totalExpected: number;
    receivedCount: number;
    needsReviewCount: number;
    missingCount: number;
  };
  nextWindow: {
    start: string;
    end: string;
    periodLabel: string;
  };
  onOpenUpload: () => void;
  onFilterMissing: () => void;
}

export const RecordCompletenessWidget: React.FC<RecordCompletenessWidgetProps> = ({
  periods,
  selectedPeriod,
  onSelectPeriod,
  completeness,
  nextWindow,
  onOpenUpload,
  onFilterMissing
}) => {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        {/* Period Selector */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 ring-1 ring-indigo-200/70 text-indigo-600 flex items-center justify-center shrink-0">
            <Calendar size={18} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-xs font-semibold text-slate-500">
                Record cycle and period
              </span>
              {selectedPeriod.isCurrent && (
                <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10.5px] font-bold text-teal-800 ring-1 ring-teal-200">
                  Current cycle
                </span>
              )}
            </div>
            <div className="relative mt-0.5">
              <label htmlFor="records-period" className="sr-only">Record period</label>
              <select
                id="records-period"
                value={selectedPeriod.id}
                onChange={e => {
                  const found = periods.find(p => p.id === e.target.value);
                  if (found) onSelectPeriod(found);
                }}
                className="max-w-full truncate rounded-md font-bold text-slate-900 text-base bg-transparent border-0 cursor-pointer pr-6 appearance-none hover:text-indigo-700 transition-colors"
              >
                {periods.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.label} ({p.financialYear})
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-0 top-1.5 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Next Collection Window Notification */}
        <div className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-1.5 text-xs text-slate-600 ring-1 ring-slate-900/[0.07]">
          <Clock size={14} className="text-indigo-600 shrink-0" />
          <span>
            Next collection window: <strong className="text-slate-800 font-semibold">{formatDate(nextWindow.start, false)} – {formatDate(nextWindow.end)}</strong> (for {nextWindow.periodLabel})
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
        {/* 1. Completeness Progress */}
        <div className="col-span-2 sm:col-span-1 border-r border-slate-100 pr-2">
          <div className="text-xs text-slate-500 font-semibold mb-1">
            Period completeness
          </div>
          <div className="flex items-baseline gap-2">
            <RollingNumber value={`${completeness.percentage}%`} className="font-display text-3xl font-semibold leading-none text-slate-900 tabular-nums" />
            <span className="text-xs text-slate-500">
              {completeness.totalExpected - completeness.missingCount} of {completeness.totalExpected} required
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2">
            <div
              className={`h-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                completeness.percentage >= 80 
                  ? 'bg-emerald-500' 
                  : completeness.percentage >= 50 
                  ? 'bg-amber-500' 
                  : 'bg-rose-500'
              }`}
              style={{ width: `${completeness.percentage}%` }}
            />
          </div>
        </div>

        {/* 2. Received Records */}
        <div className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-emerald-800">
            <span className="font-semibold">Received</span>
            <CheckCircle2 size={14} className="text-emerald-600" />
          </div>
          <div className="mt-1">
            <RollingNumber value={completeness.receivedCount} className="font-display text-2xl font-semibold leading-none tabular-nums text-emerald-900" />
            <span className="text-[11px] text-emerald-700 ml-1.5">records stored</span>
          </div>
        </div>

        {/* 3. Needs Review / Conflicts */}
        <div className="p-2.5 rounded-lg bg-amber-50/60 border border-amber-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-amber-800">
            <span className="font-semibold">Needs review</span>
            <AlertTriangle size={14} className="text-amber-600" />
          </div>
          <div className="mt-1">
            <RollingNumber value={completeness.needsReviewCount} className="font-display text-2xl font-semibold leading-none tabular-nums text-amber-900" />
            <span className="text-[11px] text-amber-700 ml-1.5">action items</span>
          </div>
        </div>

        {/* 4. Missing Records */}
        <div className="p-2.5 rounded-lg bg-rose-50/60 border border-rose-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-rose-800">
            <span className="font-semibold">Missing</span>
            <FileText size={14} className="text-rose-600" />
          </div>
          <div className="mt-1 flex items-baseline justify-between">
            <div>
              <RollingNumber value={completeness.missingCount} className="font-display text-2xl font-semibold leading-none tabular-nums text-rose-900" />
              <span className="text-[11px] text-rose-700 ml-1.5">required</span>
            </div>
            {completeness.missingCount > 0 && (
              <button
                type="button"
                onClick={onFilterMissing}
                className="text-[11px] font-bold text-rose-700 hover:text-rose-900 inline-flex items-center gap-0.5 underline"
              >
                <span>Upload</span>
                <ArrowUpRight size={12} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
