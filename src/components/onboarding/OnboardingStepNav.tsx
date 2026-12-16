import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

interface OnboardingStepNavProps {
  currentStep: number;
  totalSteps: number;
  isSubmitting: boolean;
  onBack: () => void;
  onNext: () => void;
  onComplete: () => void;
}

export const OnboardingStepNav: React.FC<OnboardingStepNavProps> = ({
  currentStep,
  totalSteps,
  isSubmitting,
  onBack,
  onNext,
  onComplete
}) => {
  return (
    <div className="mt-8 pt-5 border-t border-slate-700/80 flex items-center justify-between">
      {currentStep > 1 ? (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>
      ) : <div />}

      {currentStep < totalSteps ? (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all"
        >
          <span>Continue</span>
          <ArrowRight size={14} />
        </button>
      ) : (
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onComplete}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-400 shadow-lg shadow-emerald-600/25 transition-all"
        >
          <Sparkles size={14} />
          <span>{isSubmitting ? 'Generating Compliance Workspace...' : 'Complete Setup & Go to Home'}</span>
        </button>
      )}
    </div>
  );
};
