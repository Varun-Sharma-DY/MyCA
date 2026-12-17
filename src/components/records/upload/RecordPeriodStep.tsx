import React from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { RecordPeriod } from '../../../types';
import { RECORD_PERIODS } from '../../../api/mockData/sampleBusinessRecords';
import { buttonClasses } from '../../ui/Button';
import { INPUT } from '../../ui/fieldStyles';

interface RecordPeriodStepProps {
  selectedPeriod: RecordPeriod;
  onSelectPeriod: (period: RecordPeriod) => void;
  isCustomPeriod: boolean;
  onToggleCustomPeriod: (isCustom: boolean) => void;
  customStartDate: string;
  onChangeCustomStartDate: (date: string) => void;
  customEndDate: string;
  onChangeCustomEndDate: (date: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const RecordPeriodStep: React.FC<RecordPeriodStepProps> = ({
  selectedPeriod,
  onSelectPeriod,
  isCustomPeriod,
  onToggleCustomPeriod,
  customStartDate,
  onChangeCustomStartDate,
  customEndDate,
  onChangeCustomEndDate,
  onBack,
  onContinue
}) => {
  return (
    <div className="space-y-4">
      <div>
        <p id="record-period-label" className="block font-bold text-slate-800 mb-1.5">
          Record Period
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-labelledby="record-period-label">
          {RECORD_PERIODS.map(p => (
            <button
              key={p.id}
              type="button"
              aria-pressed={!isCustomPeriod && selectedPeriod.id === p.id}
              onClick={() => {
                onSelectPeriod(p);
                onToggleCustomPeriod(false);
              }}
              className={`p-3 rounded-xl border text-left transition-[border-color,background-color,color,box-shadow,opacity] ${
                !isCustomPeriod && selectedPeriod.id === p.id
                  ? 'border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-500'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="font-bold text-slate-900">{p.label}</div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">{p.financialYear}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/60">
        <div className="flex items-center gap-2 mb-2">
          <input
            type="checkbox"
            id="custom-period-toggle"
            checked={isCustomPeriod}
            onChange={e => onToggleCustomPeriod(e.target.checked)}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="custom-period-toggle" className="font-bold text-slate-800 cursor-pointer">
            Specify Custom Date Range
          </label>
        </div>

        {isCustomPeriod && (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div>
              <label htmlFor="recordperi-start-date" className="block text-slate-600 mb-1 font-medium">Start Date</label>
              <input id="recordperi-start-date"
                type="date"
                value={customStartDate}
                onChange={e => onChangeCustomStartDate(e.target.value)}
                className={`${INPUT} w-full`}
              />
            </div>
            <div>
              <label htmlFor="recordperi-end-date" className="block text-slate-600 mb-1 font-medium">End Date</label>
              <input id="recordperi-end-date"
                type="date"
                value={customEndDate}
                onChange={e => onChangeCustomEndDate(e.target.value)}
                className={`${INPUT} w-full`}
              />
            </div>
          </div>
        )}
      </div>

      <div className="pt-3 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
        >
          <ArrowLeft size={13} />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={onContinue}
          className={buttonClasses('primary', 'md')}
        >
          <span>Continue to Source</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
