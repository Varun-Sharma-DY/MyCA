/**
 * Structured Onboarding Domain Models
 * Adheres to Section 23 Data Model Preparation
 */

export type OnboardingEntityType = 
  | 'SALARIED_INDIVIDUAL'
  | 'SOLE_PROPRIETORSHIP'
  | 'PARTNERSHIP'
  | 'LLP'
  | 'PRIVATE_LIMITED'
  | 'PUBLIC_LIMITED'
  | 'ONE_PERSON_COMPANY'
  | 'SECTION_8'
  | 'TRUST_NGO'
  | 'OTHER';

export type EmploymentType = 'FULL_TIME' | 'CONTRACT' | 'GOVERNMENT' | 'OTHER';

export interface SalariedProfile {
  fullName: string;
  pan: string;
  dob: string;
  state: string;
  city: string;
  employerName: string;
  employmentType: EmploymentType;
  annualSalaryRange: string;
  hasMultipleEmployers: boolean;
  hasOtherIncome: boolean;
  otherIncomeNotes?: string;
  regimePreference?: 'NEW' | 'OLD' | 'NOT_SURE';
  /** Deductions and exemptions the person usually claims (labels from TAX_DEDUCTION_OPTIONS). Optional; older drafts omit it. */
  plannedDeductions?: string[];
}

export type BusinessTypeCategory = 
  | 'MANUFACTURING' 
  | 'TRADING' 
  | 'SERVICES' 
  | 'MANUFACTURING_TRADING' 
  | 'OTHER';

export interface BusinessProfileData {
  legalName: string;
  tradeName: string;
  entityType: OnboardingEntityType;
  establishmentMonth: string;
  establishmentYear: string;
  state: string;
  city: string;
  registeredAddress?: string;
  industry: string;
  businessNature: string;
  businessType: BusinessTypeCategory;
  primaryProductsServices: string;
}

export interface BusinessIdentifiers {
  pan: string;
  isGstRegistered: boolean | 'NOT_SURE';
  gstin?: string;
  tan?: string;
  cin?: string;
  llpin?: string;
  udyam?: string;
  iec?: string;
  professionalTax?: string;
  epfo?: string;
  esic?: string;
  shopsEstablishments?: string;
  fssai?: string;
}

export interface TaxProfileData {
  gstRegistered: boolean | 'NOT_SURE';
  gstFrequency?: 'MONTHLY' | 'QUARTERLY' | 'NOT_SURE';
  compositionScheme: boolean | 'NOT_SURE';
  taxAuditApplicable: boolean | 'NOT_SURE';
  presumptiveTaxation: boolean | 'NOT_SURE';
  deductsTds: boolean | 'NOT_SURE';
}

export interface LocationItem {
  id: string;
  state: string;
  city: string;
  locationType: 'BRANCH' | 'WAREHOUSE' | 'FACTORY' | 'REGISTERED_OFFICE';
  gstin?: string;
}

export interface FinancialScaleData {
  turnoverRange: string;
  employeeRange: string;
  hasPayroll: boolean | 'NOT_SURE';
  hasImports: boolean | 'NOT_SURE';
  hasExports: boolean | 'NOT_SURE';
  hasLoans: boolean | 'NOT_SURE';
  hasForeignTransactions: boolean | 'NOT_SURE';
  hasMultipleLocations: boolean | 'NOT_SURE';
  locations?: LocationItem[];
}

export interface AccountingProfileData {
  usesAccountingSoftware: boolean | 'NOT_SURE';
  softwareName?: string;
  connectLater: boolean;
}

export interface OwnershipData {
  managementType?: 'DIRECTORS' | 'PARTNERS' | 'PROPRIETOR';
  principals: string[];
  authorizedSignatory: string;
}

export interface OnboardingDraft {
  userId: string;
  currentStep: number;
  entityType: OnboardingEntityType;
  salariedProfile?: SalariedProfile;
  businessProfile?: BusinessProfileData;
  identifiers?: BusinessIdentifiers;
  taxProfile?: TaxProfileData;
  financialScale?: FinancialScaleData;
  accountingProfile?: AccountingProfileData;
  ownership?: OwnershipData;
  lastSavedAt: string;
}
