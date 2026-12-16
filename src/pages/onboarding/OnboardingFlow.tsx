import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle } from 'lucide-react';
import { useOnboardingWizard } from '../../hooks/useOnboardingWizard';
import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingStepNav } from '../../components/onboarding/OnboardingStepNav';
import { EntityTypeStep } from '../../components/onboarding/steps/EntityTypeStep';
import { SalariedProfileStep } from '../../components/onboarding/steps/SalariedProfileStep';
import { SalariedTaxRegimeStep } from '../../components/onboarding/steps/SalariedTaxRegimeStep';
import { SalariedReviewStep } from '../../components/onboarding/steps/SalariedReviewStep';
import { BusinessInfoStep } from '../../components/onboarding/steps/BusinessInfoStep';
import { BusinessIdentifiersStep } from '../../components/onboarding/steps/BusinessIdentifiersStep';
import { BusinessTaxFinancialStep } from '../../components/onboarding/steps/BusinessTaxFinancialStep';
import { BusinessAccountingStep } from '../../components/onboarding/steps/BusinessAccountingStep';
import { BusinessReviewStep } from '../../components/onboarding/steps/BusinessReviewStep';
import { LoadingState } from '../../components/common/LoadingState';
import { EASE } from '../../components/ui/motionTokens';

interface OnboardingFlowProps {
  onComplete: () => void;
  onOpenTerms?: () => void;
  onOpenPrivacy?: () => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  onComplete,
  onOpenTerms,
  onOpenPrivacy
}) => {
  const wizard = useOnboardingWizard({ onComplete });
  const reduce = useReducedMotion();
  const prevStep = useRef(wizard.currentStep);
  const direction = wizard.currentStep >= prevStep.current ? 1 : -1;
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => { prevStep.current = wizard.currentStep; }, [wizard.currentStep]);

  // Bring a step error into view so it is never missed below the fold.
  useEffect(() => {
    if (wizard.stepError) errorRef.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }, [wizard.stepError, reduce]);

  if (wizard.isInitializing) {
    return <LoadingState fullscreen message="Loading your setup progress…" subMessage="Picking up where you left off" />;
  }

  const stepTitles = Array.from({ length: wizard.totalSteps }, (_, i) => wizard.getStepTitle(i + 1));

  return (
    <div className="login-canvas ink-surface flex min-h-[100dvh] flex-col px-4 py-6 text-slate-100 sm:px-6 lg:px-8">
      <OnboardingHeader
        currentStep={wizard.currentStep}
        totalSteps={wizard.totalSteps}
        stepTitle={wizard.getStepTitle(wizard.currentStep)}
        stepTitles={stepTitles}
        saveStatus={wizard.saveStatus}
        onSaveAndExit={wizard.handleSaveAndExit}
        onSelectStep={step => wizard.setCurrentStep(step)}
      />

      <main className="mx-auto w-full max-w-4xl flex-1">
        <div className="glass-ink rounded-[1.75rem] p-5 sm:p-8">
          <AnimatePresence initial={false}>
            {wizard.stepError && (
              <motion.div
                ref={errorRef}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-[13px] text-rose-200" role="alert">
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                  <span>{wizard.stepError}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={`${wizard.isSalaried ? 's' : 'b'}-${wizard.currentStep}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 * direction }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.28, ease: EASE.out } }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -16 * direction, transition: { duration: 0.14, ease: EASE.in } }}
            >
              {wizard.currentStep === 1 && (
                <EntityTypeStep entityType={wizard.entityType} onSelect={wizard.setEntityType} />
              )}

              {wizard.isSalaried && wizard.currentStep === 2 && (
                <SalariedProfileStep salariedProfile={wizard.salariedProfile} onChange={wizard.setSalariedProfile} />
              )}
              {wizard.isSalaried && wizard.currentStep === 3 && (
                <SalariedTaxRegimeStep salariedProfile={wizard.salariedProfile} onChange={wizard.setSalariedProfile} />
              )}
              {wizard.isSalaried && wizard.currentStep === 4 && (
                <SalariedReviewStep salariedProfile={wizard.salariedProfile} onEditStep={wizard.setCurrentStep} />
              )}

              {!wizard.isSalaried && wizard.currentStep === 2 && (
                <BusinessInfoStep businessProfile={wizard.businessProfile} onChange={wizard.setBusinessProfile} />
              )}
              {!wizard.isSalaried && wizard.currentStep === 3 && (
                <BusinessIdentifiersStep
                  entityType={wizard.entityType}
                  identifiers={wizard.identifiers}
                  onChange={wizard.setIdentifiers}
                  isGstExempt={wizard.isGstExempt}
                  onChangeGstExempt={wizard.setIsGstExempt}
                />
              )}
              {!wizard.isSalaried && wizard.currentStep === 4 && (
                <BusinessTaxFinancialStep
                  taxProfile={wizard.taxProfile}
                  onChangeTaxProfile={wizard.setTaxProfile}
                  financialScale={wizard.financialScale}
                  onChangeFinancialScale={wizard.setFinancialScale}
                />
              )}
              {!wizard.isSalaried && wizard.currentStep === 5 && (
                <BusinessAccountingStep accountingProfile={wizard.accountingProfile} onChange={wizard.setAccountingProfile} />
              )}
              {!wizard.isSalaried && wizard.currentStep === 6 && (
                <BusinessReviewStep
                  entityType={wizard.entityType}
                  businessProfile={wizard.businessProfile}
                  identifiers={wizard.identifiers}
                  financialScale={wizard.financialScale}
                  taxProfile={wizard.taxProfile}
                  accountingProfile={wizard.accountingProfile}
                  onEditStep={wizard.setCurrentStep}
                />
              )}
            </motion.div>
          </AnimatePresence>

          <OnboardingStepNav
            currentStep={wizard.currentStep}
            totalSteps={wizard.totalSteps}
            isSubmitting={wizard.isSubmitting}
            onBack={wizard.handleBack}
            onNext={wizard.handleNext}
            onComplete={wizard.handleCompleteSetup}
            nextStepTitle={wizard.currentStep < wizard.totalSteps ? wizard.getStepTitle(wizard.currentStep + 1) : undefined}
          />
        </div>
      </main>

      <footer className="mx-auto mt-6 w-full max-w-4xl text-center text-[11.5px] text-slate-400">
        <span>Your progress is saved after every step, so you can leave and come back. See the </span>
        <button type="button" onClick={onOpenTerms} className="font-semibold text-slate-200 underline decoration-white/30 underline-offset-2 hover:decoration-white">Terms of Use</button>
        <span> and </span>
        <button type="button" onClick={onOpenPrivacy} className="font-semibold text-slate-200 underline decoration-white/30 underline-offset-2 hover:decoration-white">Privacy Policy</button>.
      </footer>
    </div>
  );
};
