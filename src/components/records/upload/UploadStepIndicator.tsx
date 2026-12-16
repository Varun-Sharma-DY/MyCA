import React from 'react';
import { Check } from 'lucide-react';
import { UPLOAD_STEP_LABELS } from '../../../constants/recordUpload';

interface UploadStepIndicatorProps {
  step: 1 | 2 | 3 | 4 | 5;
}

export const UploadStepIndicator: React.FC<UploadStepIndicatorProps> = ({ step }) => {
  return (
    <div className="flex items-center justify-between px-1 py-1 border-b border-slate-100">
      {UPLOAD_STEP_LABELS.map(s => (
        <div key={s.num} className="flex items-center gap-1.5">
          <span className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center font-mono ${
            step === s.num
              ? 'bg-indigo-600 text-white'
              : step > s.num
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-slate-100 text-slate-400'
          }`}>
            {step > s.num ? <Check size={12} /> : s.num}
          </span>
          <span className={`hidden md:inline font-semibold ${
            step === s.num ? 'text-slate-900' : 'text-slate-400'
          }`}>
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
};
