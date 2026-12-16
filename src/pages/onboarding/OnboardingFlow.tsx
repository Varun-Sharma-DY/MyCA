import React from 'react';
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

  if (wizard.isInitializing) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-slate-300 text-xs">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading onboarding progress...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8">

      <OnboardingHeader
        currentStep={wizard.currentStep}
        totalSteps={wizard.totalSteps}
        stepTitle={wizard.getStepTitle(wizard.currentStep)}
        saveStatus={wizard.saveStatus}
        onSaveAndExit={wizard.handleSaveAndExit}
      />

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto w-full flex-1">
        <div className="bg-slate-800/95 border border-slate-700/80 rounded-2xl shadow-xl p-5 sm:p-8 backdrop-blur-sm">

          {wizard.stepError && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle size={16} className="shrink-0 text-rose-400 mt-0.5" />
              <span>{wizard.stepError}</span>
            </div>
          )}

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

          <OnboardingStepNav
            currentStep={wizard.currentStep}
            totalSteps={wizard.totalSteps}
            isSubmitting={wizard.isSubmitting}
            onBack={wizard.handleBack}
            onNext={wizard.handleNext}
            onComplete={wizard.handleCompleteSetup}
          />
        </div>
      </div>

      {/* Wizard Footer Note */}
      <div className="max-w-4xl mx-auto w-full mt-6 text-center text-[10px] text-slate-500">
        <span>Progress is automatically preserved in your secure workspace. Need assistance? Refer to </span>
        <button type="button" onClick={onOpenTerms} className="text-indigo-400 hover:underline">Terms of Service</button>
        <span> & </span>
        <button type="button" onClick={onOpenPrivacy} className="text-indigo-400 hover:underline">Privacy Architecture</button>.
      </div>

    </div>
  );
};
