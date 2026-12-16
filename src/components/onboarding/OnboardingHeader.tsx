import React from 'react';
import { Check, LogOut, Loader2 } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { StepProgress } from '../ui/StepProgress';

interface OnboardingHeaderProps {
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
  stepTitles?: string[];
  saveStatus: 'IDLE' | 'SAVED' | 'SAVING';
  onSaveAndExit: () => void;
  /** 1-based; only completed steps are selectable. */
  onSelectStep?: (step: number) => void;
}

export const OnboardingHeader: React.FC<OnboardingHeaderProps> = ({
  currentStep,
  totalSteps,
  stepTitle,
  stepTitles,
  saveStatus,
  onSaveAndExit,
  onSelectStep
}) => {
  const titles = stepTitles ?? Array.from({ length: totalSteps }, (_, i) => (i + 1 === currentStep ? stepTitle : `Step ${i + 1}`));

  return (
    <header className="mx-auto mb-6 w-full max-w-4xl">
      <div className="flex items-center justify-between gap-3 pb-5">
        <div className="flex min-w-0 items-center gap-3">
          <BrandLogo size={38} className="rounded-xl" />
          <div className="min-w-0">
            <h1 className="font-display text-lg font-semibold tracking-tight text-white">Set up your workspace</h1>
            <p className="truncate text-xs text-slate-400">A few details let MyCA work out which obligations apply to you.</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs font-medium sm:inline-flex" aria-live="polite">
            {saveStatus === 'SAVED' && (<><Check size={13} className="text-teal-300" aria-hidden="true" /><span className="text-teal-200">Progress saved</span></>)}
            {saveStatus === 'SAVING' && (<><Loader2 size={13} className="animate-spin text-slate-400" aria-hidden="true" /><span className="text-slate-400">Saving…</span></>)}
          </span>

          <button
            type="button"
            onClick={onSaveAndExit}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white"
          >
            <LogOut size={13} aria-hidden="true" />
            <span>Save &amp; exit</span>
          </button>
        </div>
      </div>

      <StepProgress
        steps={titles}
        current={currentStep - 1}
        tone="ink"
        onSelectStep={onSelectStep ? i => onSelectStep(i + 1) : undefined}
      />
    </header>
  );
};
