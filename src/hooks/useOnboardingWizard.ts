import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBusiness } from '../context/BusinessContext';
import { onboardingService } from '../services/onboardingService';
import {
  OnboardingDraft,
  OnboardingEntityType,
  SalariedProfile,
  BusinessProfileData,
  BusinessIdentifiers,
  TaxProfileData,
  FinancialScaleData,
  AccountingProfileData
} from '../types/onboarding';
import { validateOnboardingStep } from '../utils/onboardingValidation';

interface UseOnboardingWizardArgs {
  onComplete: () => void;
}

/**
 * Owns all state, draft persistence, validation, and step-navigation
 * behavior for the onboarding wizard, extracted verbatim from OnboardingFlow.tsx.
 */
export function useOnboardingWizard({ onComplete }: UseOnboardingWizardArgs) {
  const { user, refreshUser, logout } = useAuth();
  const { refreshAll } = useBusiness();

  // Loading and saving states
  const [isInitializing, setIsInitializing] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'IDLE' | 'SAVED' | 'SAVING'>('IDLE');
  const [stepError, setStepError] = useState<string | null>(null);

  // Flow State
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [entityType, setEntityType] = useState<OnboardingEntityType>('PRIVATE_LIMITED');

  // Salaried Profile State
  const [salariedProfile, setSalariedProfile] = useState<SalariedProfile>({
    fullName: user?.fullName || '',
    pan: '',
    dob: '',
    state: 'Maharashtra',
    city: 'Mumbai',
    employerName: '',
    employmentType: 'FULL_TIME',
    annualSalaryRange: '15L_TO_30L',
    hasMultipleEmployers: false,
    hasOtherIncome: false,
    regimePreference: 'NEW'
  });

  // Business Profile State
  const [businessProfile, setBusinessProfile] = useState<BusinessProfileData>({
    legalName: '',
    tradeName: '',
    entityType: 'PRIVATE_LIMITED',
    establishmentMonth: '04',
    establishmentYear: '2023',
    state: 'Maharashtra',
    city: 'Mumbai',
    registeredAddress: '',
    industry: 'Information Technology & SaaS',
    businessNature: 'Software & Technology Services',
    businessType: 'SERVICES',
    primaryProductsServices: ''
  });

  // Business Identifiers State
  const [identifiers, setIdentifiers] = useState<BusinessIdentifiers>({
    pan: '',
    isGstRegistered: true,
    gstin: '',
    tan: '',
    cin: '',
    llpin: '',
    udyam: '',
    iec: '',
    professionalTax: '',
    epfo: '',
    esic: ''
  });
  const [isGstExempt, setIsGstExempt] = useState(false);

  // Tax Profile State
  const [taxProfile, setTaxProfile] = useState<TaxProfileData>({
    gstRegistered: true,
    gstFrequency: 'MONTHLY',
    compositionScheme: false,
    taxAuditApplicable: false,
    presumptiveTaxation: false,
    deductsTds: true
  });

  // Financial Scale State
  const [financialScale, setFinancialScale] = useState<FinancialScaleData>({
    turnoverRange: '1CR_TO_5CR',
    employeeRange: '6-20',
    hasPayroll: true,
    hasImports: false,
    hasExports: false,
    hasLoans: false,
    hasForeignTransactions: false,
    hasMultipleLocations: false,
    locations: []
  });

  // Accounting Profile State
  const [accountingProfile, setAccountingProfile] = useState<AccountingProfileData>({
    usesAccountingSoftware: true,
    softwareName: 'Tally / TallyPrime',
    connectLater: true
  });

  // 1. Initial Load: Restore saved draft if available
  useEffect(() => {
    let isMounted = true;
    async function loadSavedDraft() {
      if (!user) return;
      try {
        const draft = await onboardingService.getDraft(user.id);
        if (draft && isMounted) {
          setCurrentStep(draft.currentStep || 1);
          if (draft.entityType) setEntityType(draft.entityType);
          if (draft.salariedProfile) setSalariedProfile(draft.salariedProfile);
          if (draft.businessProfile) setBusinessProfile(draft.businessProfile);
          if (draft.identifiers) {
            setIdentifiers(draft.identifiers);
            setIsGstExempt(draft.identifiers.isGstRegistered === false);
          }
          if (draft.taxProfile) setTaxProfile(draft.taxProfile);
          if (draft.financialScale) setFinancialScale(draft.financialScale);
          if (draft.accountingProfile) setAccountingProfile(draft.accountingProfile);
        }
      } catch (err) {
        // Fallback to default state
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    }
    loadSavedDraft();
    return () => { isMounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Construct current draft
  const getCurrentDraft = (step: number = currentStep): OnboardingDraft => ({
    userId: user?.id || 'guest',
    currentStep: step,
    entityType,
    salariedProfile: entityType === 'SALARIED_INDIVIDUAL' ? salariedProfile : undefined,
    businessProfile: entityType !== 'SALARIED_INDIVIDUAL' ? { ...businessProfile, entityType } : undefined,
    identifiers: entityType !== 'SALARIED_INDIVIDUAL' ? { ...identifiers, isGstRegistered: !isGstExempt } : undefined,
    taxProfile: entityType !== 'SALARIED_INDIVIDUAL' ? taxProfile : undefined,
    financialScale: entityType !== 'SALARIED_INDIVIDUAL' ? financialScale : undefined,
    accountingProfile: entityType !== 'SALARIED_INDIVIDUAL' ? accountingProfile : undefined,
    lastSavedAt: new Date().toISOString()
  });

  // Save draft helper
  const saveCurrentDraft = async (step: number = currentStep) => {
    if (!user) return;
    setSaveStatus('SAVING');
    try {
      const draft = getCurrentDraft(step);
      await onboardingService.saveDraft(draft);
      setSaveStatus('SAVED');
      setTimeout(() => setSaveStatus('IDLE'), 1800);
    } catch {
      setSaveStatus('IDLE');
    }
  };

  // Determine dynamic steps based on entity selection
  const isSalaried = entityType === 'SALARIED_INDIVIDUAL';
  const totalSteps = isSalaried ? 4 : 6;

  const getStepTitle = (step: number): string => {
    if (step === 1) return 'Select Entity Type';
    if (isSalaried) {
      if (step === 2) return 'Personal & Employment Profile';
      if (step === 3) return 'Tax & Investment Regime';
      if (step === 4) return 'Review & Launch Workspace';
    } else {
      if (step === 2) return 'Business Information';
      if (step === 3) return 'Identifiers & Registrations';
      if (step === 4) return 'Tax & Financial Scale';
      if (step === 5) return 'Accounting Systems';
      if (step === 6) return 'Review & Launch Workspace';
    }
    return '';
  };

  // Validation logic per step
  const validateCurrentStep = (): boolean => {
    const error = validateOnboardingStep({
      currentStep,
      isSalaried,
      salariedProfile,
      businessProfile,
      identifiers,
      isGstExempt
    });
    setStepError(error);
    return error === null;
  };

  // Next step navigation
  const handleNext = async () => {
    if (!validateCurrentStep()) return;
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    await saveCurrentDraft(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Previous step navigation
  const handleBack = async () => {
    if (currentStep > 1) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      setStepError(null);
      await saveCurrentDraft(prevStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Save & Exit action
  const handleSaveAndExit = async () => {
    await saveCurrentDraft(currentStep);
    await logout();
  };

  // Final submission
  const handleCompleteSetup = async () => {
    setIsSubmitting(true);
    setStepError(null);
    try {
      const draft = getCurrentDraft(currentStep);
      await onboardingService.completeOnboarding(draft);
      await refreshUser();
      await refreshAll();
      onComplete();
    } catch (err: any) {
      setStepError(err?.message || 'Failed to complete workspace configuration. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isInitializing,
    isSubmitting,
    saveStatus,
    stepError,
    currentStep,
    setCurrentStep,
    entityType,
    setEntityType,
    salariedProfile,
    setSalariedProfile,
    businessProfile,
    setBusinessProfile,
    identifiers,
    setIdentifiers,
    isGstExempt,
    setIsGstExempt,
    taxProfile,
    setTaxProfile,
    financialScale,
    setFinancialScale,
    accountingProfile,
    setAccountingProfile,
    isSalaried,
    totalSteps,
    getStepTitle,
    handleNext,
    handleBack,
    handleSaveAndExit,
    handleCompleteSetup
  };
}

export type UseOnboardingWizardResult = ReturnType<typeof useOnboardingWizard>;
