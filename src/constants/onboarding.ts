/**
 * Static option lists and lookup data for the onboarding wizard.
 * Extracted verbatim from OnboardingFlow.tsx — values and ordering are unchanged.
 */
import {
  Building2,
  User,
  Briefcase,
  Landmark,
  Layers,
  type LucideIcon
} from 'lucide-react';
import { OnboardingEntityType, BusinessTypeCategory } from '../types/onboarding';

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi NCR', 'Chandigarh', 'Jammu & Kashmir', 'Ladakh'
];

export const INDUSTRIES = [
  'Information Technology & SaaS',
  'Engineering & Heavy Manufacturing',
  'Textiles, Garments & Apparel',
  'Chemicals & Pharmaceuticals',
  'Retail, Wholesale & E-Commerce',
  'Automotive & Ancillaries',
  'Food Processing & FMCG',
  'Healthcare & Medical Devices',
  'Logistics, Warehousing & Freight',
  'Real Estate & Infrastructure',
  'Banking & Financial Services (BFSI)',
  'Professional Consulting & Legal',
  'Education & EdTech',
  'Hospitality & Tourism',
  'Renewable Energy & Cleantech',
  'Other Commercial Enterprise'
];

export interface EntityTypeOption {
  id: OnboardingEntityType;
  title: string;
  desc: string;
  badge: string;
  icon: LucideIcon;
}

export const ENTITY_TYPE_OPTIONS: EntityTypeOption[] = [
  {
    id: 'SALARIED_INDIVIDUAL',
    title: 'Salaried Individual',
    desc: 'Working professional filing personal ITR, HRA, 80C deductions & Form 16/AIS reconciliation',
    badge: 'Personal ITR',
    icon: User
  },
  {
    id: 'SOLE_PROPRIETORSHIP',
    title: 'Sole Proprietorship',
    desc: 'Single-owner business, freelancer, consultant, or independent merchant',
    badge: 'Business',
    icon: Briefcase
  },
  {
    id: 'PRIVATE_LIMITED',
    title: 'Private Limited Company (Pvt Ltd)',
    desc: 'Closely held enterprise registered under Companies Act 2013 with 2+ directors',
    badge: 'Corporate',
    icon: Building2
  },
  {
    id: 'LLP',
    title: 'Limited Liability Partnership (LLP)',
    desc: 'Partnership with limited liability registered with MCA under LLP Act 2008',
    badge: 'Corporate',
    icon: Layers
  },
  {
    id: 'PARTNERSHIP',
    title: 'Partnership Firm',
    desc: 'Traditional partnership firm registered under the Indian Partnership Act 1932',
    badge: 'Firm',
    icon: Briefcase
  },
  {
    id: 'ONE_PERSON_COMPANY',
    title: 'One Person Company (OPC)',
    desc: 'Single-member corporate company established under Companies Act 2013',
    badge: 'Corporate',
    icon: Building2
  },
  {
    id: 'PUBLIC_LIMITED',
    title: 'Public Limited Company',
    desc: 'Enterprise with 7+ shareholders and statutory public reporting requirements',
    badge: 'Corporate',
    icon: Building2
  },
  {
    id: 'SECTION_8',
    title: 'Section 8 Company (Non-Profit)',
    desc: 'Non-profit corporate company incorporated for social, educational, or charity work',
    badge: 'Non-Profit',
    icon: Landmark
  },
  {
    id: 'TRUST_NGO',
    title: 'Trust / Society / NGO',
    desc: 'Charitable trust, society, or 12A/80G registered non-governmental organization',
    badge: 'Non-Profit',
    icon: Landmark
  },
  {
    id: 'OTHER',
    title: 'Other Entity (AOP / BOI)',
    desc: 'Association of Persons, Body of Individuals, or cooperative enterprise',
    badge: 'Specialized',
    icon: Briefcase
  }
];

export const EMPLOYMENT_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: 'FULL_TIME', label: 'Full-Time Salaried (Private)' },
  { value: 'GOVERNMENT', label: 'Central / State Government / PSU' },
  { value: 'CONTRACT', label: 'Fixed-Term Contract / Retainer' },
  { value: 'OTHER', label: 'Other Employment' }
];

export const ANNUAL_SALARY_RANGE_OPTIONS: { value: string; label: string }[] = [
  { value: 'BELOW_7_5L', label: 'Up to ₹7,50,000 (Tax Rebate 87A)' },
  { value: '7_5L_TO_15L', label: '₹7,50,000 – ₹15,00,000' },
  { value: '15L_TO_30L', label: '₹15,00,000 – ₹30,00,000' },
  { value: '30L_TO_50L', label: '₹30,00,000 – ₹50,00,000' },
  { value: 'ABOVE_50L', label: 'Above ₹50,00,000 (Surcharge Applicable)' }
];

export interface TaxRegimeOption {
  id: 'NEW' | 'OLD' | 'NOT_SURE';
  title: string;
  subtitle: string;
  desc: string;
}

export const TAX_REGIME_OPTIONS: TaxRegimeOption[] = [
  {
    id: 'NEW',
    title: 'New Tax Regime',
    subtitle: 'Section 115BAC Default',
    desc: 'Lower tax slab rates with ₹75,000 standard deduction. No proof of 80C/80D investments required.'
  },
  {
    id: 'OLD',
    title: 'Old Tax Regime',
    subtitle: 'With Deductions',
    desc: 'Higher tax slab rates but allows full exemptions for HRA, 80C (up to 1.5L), 80D, and Home Loan interest.'
  },
  {
    id: 'NOT_SURE',
    title: 'Help Me Compare',
    subtitle: 'Regime Optimizer',
    desc: 'MyCA will automatically compute tax liability under both regimes upon Form 16 upload and recommend the lower tax.'
  }
];

export const TAX_DEDUCTION_OPTIONS: { label: string }[] = [
  { label: 'House Rent Allowance (HRA Exemption under Sec 10(13A))' },
  { label: 'Section 80C Investments (EPF, PPF, ELSS Mutual Funds, Term Life)' },
  { label: 'Section 80D Mediclaim (Self, Family & Senior Parents Insurance)' },
  { label: 'Section 24 Home Loan Interest (up to ₹2,00,000)' },
  { label: 'National Pension Scheme (NPS 80CCD(1B) extra ₹50,000)' },
  { label: 'Education Loan Interest (Section 80E)' }
];

export const ESTABLISHMENT_MONTHS = [
  '01 - Jan', '02 - Feb', '03 - Mar', '04 - Apr', '05 - May', '06 - Jun',
  '07 - Jul', '08 - Aug', '09 - Sep', '10 - Oct', '11 - Nov', '12 - Dec'
];

export const ESTABLISHMENT_YEARS = Array.from({ length: 30 }, (_, i) => 2025 - i);

export const BUSINESS_TYPE_OPTIONS: { value: BusinessTypeCategory; label: string }[] = [
  { value: 'SERVICES', label: 'Services / Consulting' },
  { value: 'MANUFACTURING', label: 'Manufacturing / Production' },
  { value: 'TRADING', label: 'Trading / Distribution' },
  { value: 'MANUFACTURING_TRADING', label: 'Manufacturing & Trading' },
  { value: 'OTHER', label: 'Other Activity' }
];

export const TURNOVER_RANGE_OPTIONS: { value: string; label: string }[] = [
  { value: 'BELOW_20L', label: 'Below ₹20 lakh (GST Exempt threshold)' },
  { value: '20L_TO_40L', label: '₹20 lakh – ₹40 lakh' },
  { value: '40L_TO_1_5CR', label: '₹40 lakh – ₹1.5 crore' },
  { value: '1_5CR_TO_5CR', label: '₹1.5 crore – ₹5 crore (Tax Audit threshold)' },
  { value: '5CR_TO_50CR', label: '₹5 crore – ₹50 crore' },
  { value: 'ABOVE_50CR', label: 'Above ₹50 crore (E-Invoicing mandatory)' }
];

export const EMPLOYEE_RANGE_OPTIONS: { value: string; label: string }[] = [
  { value: '1-5', label: '1 – 5 team members' },
  { value: '6-20', label: '6 – 20 employees (EPFO threshold at 20)' },
  { value: '21-50', label: '21 – 50 employees' },
  { value: '51-200', label: '51 – 200 employees' },
  { value: '200+', label: '200+ enterprise staff' }
];

export interface AccountingSoftwareOption {
  name: string;
  desc: string;
}

export const ACCOUNTING_SOFTWARE_OPTIONS: AccountingSoftwareOption[] = [
  { name: 'Tally / TallyPrime', desc: 'Desktop or cloud connected Tally XML/ODBC sync' },
  { name: 'Zoho Books', desc: 'Direct REST API synchronization & e-way bills' },
  { name: 'Busy Accounting', desc: 'GST enabled trading and inventory books' },
  { name: 'Marg ERP', desc: 'Pharma & FMCG retail distribution accounts' },
  { name: 'QuickBooks Online', desc: 'Intuit cloud accounting & recurring invoicing' },
  { name: 'Excel / Spreadsheets', desc: 'Custom workbook reconciliation templates' },
  { name: 'No Software Currently', desc: 'Starting fresh with MyCA bookkeeping ledger' },
  { name: 'I am not sure', desc: 'My Chartered Accountant handles software entries' }
];
