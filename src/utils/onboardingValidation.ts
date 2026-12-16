/**
 * Pure per-step validation for the onboarding wizard.
 * Extracted verbatim from OnboardingFlow.tsx's validateCurrentStep — same
 * rules, same messages, just made independently callable/testable.
 *
 * Returns an error message string when the step is invalid, or null when valid.
 */
import { SalariedProfile, BusinessProfileData, BusinessIdentifiers } from '../types/onboarding';
import { isValidPan, isValidGstin } from './validation';

export interface ValidateOnboardingStepParams {
  currentStep: number;
  isSalaried: boolean;
  salariedProfile: SalariedProfile;
  businessProfile: BusinessProfileData;
  identifiers: BusinessIdentifiers;
  isGstExempt: boolean;
}

export function validateOnboardingStep({
  currentStep,
  isSalaried,
  salariedProfile,
  businessProfile,
  identifiers,
  isGstExempt
}: ValidateOnboardingStepParams): string | null {
  // Step 1: Entity selection is always valid
  if (currentStep === 1) return null;

  // Salaried Branch
  if (isSalaried) {
    if (currentStep === 2) {
      if (!salariedProfile.fullName.trim()) {
        return 'Please enter your full legal name.';
      }
      if (!isValidPan(salariedProfile.pan)) {
        return 'Please enter a valid 10-character Permanent Account Number (PAN).';
      }
      if (!salariedProfile.dob) {
        return 'Date of birth is required for tax calendar mapping.';
      }
      if (!salariedProfile.employerName.trim()) {
        return 'Employer name is required.';
      }
      return null;
    }
    return null;
  }

  // Business Branch
  if (currentStep === 2) {
    if (!businessProfile.legalName.trim() || businessProfile.legalName.trim().length < 2) {
      return 'Legal business name is required.';
    }
    if (!businessProfile.city.trim()) {
      return 'Operating city is required.';
    }
    if (!businessProfile.primaryProductsServices.trim()) {
      return 'Please describe your primary products or services.';
    }
    return null;
  }

  if (currentStep === 3) {
    if (!isValidPan(identifiers.pan)) {
      return 'Valid 10-character Entity PAN is required.';
    }
    if (!isGstExempt && !isValidGstin(identifiers.gstin)) {
      return 'Please enter a valid 15-character GSTIN, or check "Not registered for GST".';
    }
    return null;
  }

  return null;
}
