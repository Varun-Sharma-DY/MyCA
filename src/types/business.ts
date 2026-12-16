/**
 * Core Domain Entities for MyCA Compliance Platform
 */

export type UserRole = 'OWNER' | 'FINANCE_ADMIN' | 'COMPLIANCE_OFFICER' | 'EMPLOYEE' | 'EXTERNAL_CA' | 'AUDITOR';

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  emailVerified: boolean;
  mfaEnabled: boolean;
  createdAt: string;
  currentBusinessId: string;
  businessRoles: {
    businessId: string;
    role: UserRole;
  }[];
  onboardingCompleted?: boolean;
  termsAccepted?: boolean;
  termsVersion?: string;
  privacyVersion?: string;
  consentTimestamp?: string;
}

export type EntityType = 
  | 'PRIVATE_LIMITED'
  | 'PUBLIC_LIMITED'
  | 'LLP'
  | 'SOLE_PROPRIETORSHIP'
  | 'PARTNERSHIP'
  | 'ONE_PERSON_COMPANY'
  | 'SECTION_8';

export type NatureOfBusiness = 'MANUFACTURING' | 'SERVICE' | 'TRADING' | 'HYBRID';
export type TurnoverRange = 'BELOW_20L' | '20L_TO_40L' | '40L_TO_1_5CR' | '1_5CR_TO_5CR' | '5CR_TO_50CR' | 'ABOVE_50CR';
export type AccountingSoftware = 'TALLY' | 'ZOHO_BOOKS' | 'QUICKBOOKS' | 'EXCEL' | 'OTHER';

export interface BusinessRegistration {
  pan: string;
  cin?: string;
  llpin?: string;
  gstin?: string;
  tan?: string;
  epfoCode?: string;
  esicCode?: string;
  msmeUdyam?: string;
  msmeUdyamNumber?: string;
  professionalTaxNo?: string;
}

export interface BusinessOperations {
  state: string;
  operatingCities: string[];
  registeredAddress: string;
  industry: string;
  natureOfBusiness: NatureOfBusiness;
  productsServices: string[];
  hasExportActivity: boolean;
  hasImportActivity: boolean;
}

export interface FinancialProfile {
  turnoverRange: TurnoverRange;
  approxAnnualTurnoverInr: number;
  employeeCount: number;
  monthlyPayrollInr: number;
  financialYear: string;
  accountingSoftware?: AccountingSoftware;
}

export interface BusinessMember {
  userId: string;
  fullName: string;
  email: string;
  userName?: string;
  userEmail?: string;
  role: UserRole;
  joinedAt: string;
  avatarUrl?: string;
}

export interface Business {
  id: string;
  legalName: string;
  tradeName: string;
  entityType: EntityType;
  incorporationDate: string;
  registrations: BusinessRegistration;
  operations: BusinessOperations;
  financialProfile: FinancialProfile;
  profileCompletionPercentage: number;
  missingRecommendations: string[];
  members: BusinessMember[];
  complianceHealthScore: number; // 0 - 100
  createdAt: string;
  updatedAt: string;
}
