import React from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

interface OnboardingStepNavProps {
  currentStep: number;
  totalSteps: number;
  isSubmitting: boolean;
  onBack: () => void;
  onNext: () => void;
  onComplete: () => void;
  /** Named in the Continue button so the user knows what comes next. */
  nextStepTitle?: string;
}

/**
 * Wizard actions, pinned to the bottom of the viewport while the step
 * scrolls, so Continue is always within reach. Back stays on the left,
 * the forward action on the right, on every step.
 */
export const OnboardingStepNav: React.FC<OnboardingStepNavProps> = ({
  currentStep,
  totalSteps,
  isSubmitting,
  onBack,
  onNext,
  onComplete,
  nextStepTitle
}) => {
  return (
    <div className="sticky bottom-3 z-10 -mx-2 mt-8 sm:-mx-4">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-2 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:p-2.5">
        {currentStep > 1 ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl px-4 text-[13px] font-semibold text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back</span>
          </button>
        ) : (
          <span className="px-3 text-xs text-slate-400">Progress is saved at each step</span>
        )}

        {currentStep < totalSteps ? (
          <Button
            variant="primary"
            size="lg"
            onClick={onNext}
            trailingIcon={<ArrowRight size={16} aria-hidden="true" />}
            aria-label={nextStepTitle ? `Continue to ${nextStepTitle}` : 'Continue'}
          >
            <span>Continue</span>
            {nextStepTitle && <span className="hidden font-medium text-indigo-100 md:inline">{` · ${nextStepTitle}`}</span>}
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            magnetic
            onClick={onComplete}
            status={isSubmitting ? 'pending' : 'idle'}
            pendingLabel="Building your compliance workspace…"
            leadingIcon={<Sparkles size={15} aria-hidden="true" />}
          >
            Complete setup &amp; go to Home
          </Button>
        )}
      </div>
    </div>
  );
};
