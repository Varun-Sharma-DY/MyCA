import React from 'react';
import { Check, Save } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface OnboardingHeaderProps {
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
  saveStatus: 'IDLE' | 'SAVED' | 'SAVING';
  onSaveAndExit: () => void;
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  currentStep,
  totalSteps,
  stepTitle,
  saveStatus,
  onSaveAndExit
}) => {
  return (
    <div className="max-w-4xl mx-auto w-full mb-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <BrandLogo size={36} className="rounded-xl shadow-md shadow-indigo-600/30" />
          <div>
            <h2 className="text-sm font-bold text-white tracking-tight">
              MyCA Onboarding Wizard
            </h2>
            <p className="text-[11px] text-slate-400">
              Step {currentStep} of {totalSteps} — {stepTitle}
            </p>
          </div>
        </div>

        {/* Action buttons on header */}
        <div className="flex items-center gap-3">
          {saveStatus === 'SAVED' && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
              <Check size={12} />
              <span>Draft Saved</span>
            </span>
          )}
          {saveStatus === 'SAVING' && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-400">
              <span>Saving draft...</span>
            </span>
          )}

          <button
            type="button"
            onClick={onSaveAndExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-750 border border-slate-700 transition-colors shadow-2xs"
          >
            <Save size={13} />
            <span>Save & Exit</span>
          </button>
        </div>
      </div>

      {/* Visual Progress Bar */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
        <div
          className="bg-indigo-500 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
};
