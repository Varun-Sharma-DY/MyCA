import { describe, it, expect } from 'vitest';
import { validateOnboardingStep, ValidateOnboardingStepParams } from './onboardingValidation';

const validParams = (): ValidateOnboardingStepParams => ({
  currentStep: 1,
  isSalaried: false,
  isGstExempt: false,
  salariedProfile: {
    fullName: 'Priya Nair',
    pan: 'ABCDE1234F',
    dob: '1992-06-14',
    state: 'Maharashtra',
    city: 'Mumbai',
    employerName: 'Infosys Ltd',
    employmentType: 'FULL_TIME',
    annualSalaryRange: '15L_TO_30L',
    hasMultipleEmployers: false,
    hasOtherIncome: false,
    regimePreference: 'NEW'
  },
  businessProfile: {
    legalName: 'Sharma Engineering Works Pvt Ltd',
    tradeName: '',
    entityType: 'PRIVATE_LIMITED',
    establishmentMonth: '04',
    establishmentYear: '2023',
    state: 'Maharashtra',
    city: 'Pune',
    industry: 'Information Technology & SaaS',
    businessNature: 'Software & Technology Services',
    businessType: 'SERVICES',
    primaryProductsServices: 'CNC machined components'
  },
  identifiers: {
    pan: 'AABCE1234F',
    isGstRegistered: true,
    gstin: '27AABCE1234F1Z5'
  }
});

describe('validateOnboardingStep — shared', () => {
  it('always accepts step 1 (entity selection)', () => {
    expect(validateOnboardingStep({ ...validParams(), currentStep: 1, isSalaried: true })).toBeNull();
    expect(validateOnboardingStep({ ...validParams(), currentStep: 1, isSalaried: false })).toBeNull();
  });
});

describe('validateOnboardingStep — salaried branch', () => {
  const step2 = (patch: Partial<ValidateOnboardingStepParams['salariedProfile']>) => {
    const p = validParams();
    return validateOnboardingStep({ ...p, currentStep: 2, isSalaried: true, salariedProfile: { ...p.salariedProfile, ...patch } });
  };

  it('accepts a complete personal profile', () => {
    expect(step2({})).toBeNull();
  });

  it('reports the first failing field in the original order', () => {
    expect(step2({ fullName: '  ' })).toBe('Please enter your full legal name.');
    expect(step2({ pan: 'SHORT' })).toBe('Please enter a valid 10-character Permanent Account Number (PAN).');
    expect(step2({ dob: '' })).toBe('Date of birth is required for tax calendar mapping.');
    expect(step2({ employerName: '' })).toBe('Employer name is required.');
    expect(step2({ fullName: '', pan: '' })).toBe('Please enter your full legal name.');
  });

  it('does not validate business fields for salaried steps 3+', () => {
    const p = validParams();
    expect(validateOnboardingStep({ ...p, currentStep: 3, isSalaried: true, identifiers: { ...p.identifiers, pan: '' } })).toBeNull();
  });
});

describe('validateOnboardingStep — business branch', () => {
  it('step 2 requires legal name (2+ chars), city and products', () => {
    const p = validParams();
    const run = (patch: Partial<ValidateOnboardingStepParams['businessProfile']>) =>
      validateOnboardingStep({ ...p, currentStep: 2, businessProfile: { ...p.businessProfile, ...patch } });

    expect(run({})).toBeNull();
    expect(run({ legalName: 'A' })).toBe('Legal business name is required.');
    expect(run({ city: ' ' })).toBe('Operating city is required.');
    expect(run({ primaryProductsServices: '' })).toBe('Please describe your primary products or services.');
  });

  it('step 3 requires a valid PAN and a GSTIN unless GST-exempt', () => {
    const p = validParams();
    const run = (patch: Partial<ValidateOnboardingStepParams['identifiers']>, isGstExempt = false) =>
      validateOnboardingStep({ ...p, currentStep: 3, isGstExempt, identifiers: { ...p.identifiers, ...patch } });

    expect(run({})).toBeNull();
    expect(run({ pan: 'BAD' })).toBe('Valid 10-character Entity PAN is required.');
    expect(run({ gstin: '' })).toBe('Please enter a valid 15-character GSTIN, or check "Not registered for GST".');
    expect(run({ gstin: '' }, true)).toBeNull();
  });

  it('has no required fields on steps 4-6', () => {
    const p = validParams();
    for (const currentStep of [4, 5, 6]) {
      expect(validateOnboardingStep({ ...p, currentStep, identifiers: { ...p.identifiers, pan: '' } })).toBeNull();
    }
  });
});
