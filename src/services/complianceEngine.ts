/**
 * Compliance Intelligence layer — pure functions over already-fetched
 * Business/ComplianceItem data. Nothing here calls a repository directly;
 * callers (hooks/pages) supply the data they already loaded via
 * businessService/complianceService, so this stays swappable: once a real
 * applicability/rules engine exists server-side, these functions get
 * replaced (or become thin wrappers around a new engine repository) without
 * the UI changing.
 */
import { Business, EntityType } from '../types/business';
import { ComplianceItem, ComplianceCategory, ComplianceStatus } from '../types/compliance';
import { DataGap, CompletenessImpact } from '../types/completeness';
import { EvidenceBasis } from '../types/evidence';

const COMPANY_ENTITY_TYPES: EntityType[] = ['PRIVATE_LIMITED', 'PUBLIC_LIMITED', 'ONE_PERSON_COMPANY', 'SECTION_8'];

// Statutory thresholds used to decide whether a registration should already exist.
const EPFO_EMPLOYEE_THRESHOLD = 20;
const ESIC_EMPLOYEE_THRESHOLD = 10;

/**
 * Identifies missing business-profile information that blocks either
 * determining applicability or completing a filing, plus lower-impact
 * accuracy improvements already on file (Business.missingRecommendations).
 */
export function getDataGaps(business: Business): DataGap[] {
  const gaps: DataGap[] = [];
  const { registrations, financialProfile, operations, entityType } = business;

  if (!registrations.tan) {
    gaps.push({
      id: `gap_${business.id}_tan`,
      fieldKey: 'registrations.tan',
      fieldLabel: 'TAN (Tax Deduction Account Number)',
      businessProfileSection: 'TAX',
      reason: 'Required to determine and file TDS deposit and quarterly TDS return obligations under the Income-tax Act.',
      impact: 'BLOCKS_APPLICABILITY',
      affectedCategories: ['INCOME_TAX']
    });
  }

  if (!registrations.gstin) {
    gaps.push({
      id: `gap_${business.id}_gstin`,
      fieldKey: 'registrations.gstin',
      fieldLabel: 'GSTIN (GST Identification Number)',
      businessProfileSection: 'TAX',
      reason: 'Required to determine which GST returns (GSTR-1, GSTR-3B, etc.) apply and on what cycle.',
      impact: 'BLOCKS_APPLICABILITY',
      affectedCategories: ['GST']
    });
  }

  if (financialProfile.employeeCount >= EPFO_EMPLOYEE_THRESHOLD && !registrations.epfoCode) {
    gaps.push({
      id: `gap_${business.id}_epfo`,
      fieldKey: 'registrations.epfoCode',
      fieldLabel: 'EPFO Establishment Code',
      businessProfileSection: 'TAX',
      reason: `Establishments with ${EPFO_EMPLOYEE_THRESHOLD}+ employees (you have ${financialProfile.employeeCount}) must register under EPF — without an EPFO code MyCA cannot generate your monthly ECR filing obligation.`,
      impact: 'BLOCKS_APPLICABILITY',
      affectedCategories: ['PAYROLL']
    });
  }

  if (financialProfile.employeeCount >= ESIC_EMPLOYEE_THRESHOLD && !registrations.esicCode) {
    gaps.push({
      id: `gap_${business.id}_esic`,
      fieldKey: 'registrations.esicCode',
      fieldLabel: 'ESIC Registration Number',
      businessProfileSection: 'TAX',
      reason: `Establishments with ${ESIC_EMPLOYEE_THRESHOLD}+ employees (you have ${financialProfile.employeeCount}) are typically liable for ESIC — without a registration number MyCA cannot confirm your monthly contribution obligation.`,
      impact: 'BLOCKS_APPLICABILITY',
      affectedCategories: ['PAYROLL']
    });
  }

  if (financialProfile.employeeCount > 0 && !registrations.professionalTaxNo) {
    gaps.push({
      id: `gap_${business.id}_ptax`,
      fieldKey: 'registrations.professionalTaxNo',
      fieldLabel: 'Professional Tax Registration (PTRC/PTEC)',
      businessProfileSection: 'TAX',
      reason: `${operations.state} levies Professional Tax on salaried staff — without a registration number MyCA cannot confirm your monthly PTRC filing obligation.`,
      impact: 'BLOCKS_FILING',
      affectedCategories: ['PAYROLL']
    });
  }

  if (COMPANY_ENTITY_TYPES.includes(entityType) && !registrations.cin) {
    gaps.push({
      id: `gap_${business.id}_cin`,
      fieldKey: 'registrations.cin',
      fieldLabel: 'CIN (Corporate Identification Number)',
      businessProfileSection: 'IDENTITY',
      reason: 'Required to file MCA annual forms (AOC-4, MGT-7) and to verify your company\'s active status with the Registrar of Companies.',
      impact: 'BLOCKS_APPLICABILITY',
      affectedCategories: ['MCA']
    });
  }

  if (entityType === 'LLP' && !registrations.llpin) {
    gaps.push({
      id: `gap_${business.id}_llpin`,
      fieldKey: 'registrations.llpin',
      fieldLabel: 'LLPIN (LLP Identification Number)',
      businessProfileSection: 'IDENTITY',
      reason: 'Required to file LLP annual return (Form 11) and statement of accounts (Form 8) with the MCA.',
      impact: 'BLOCKS_APPLICABILITY',
      affectedCategories: ['MCA']
    });
  }

  if (!operations.registeredAddress?.trim()) {
    gaps.push({
      id: `gap_${business.id}_address`,
      fieldKey: 'operations.registeredAddress',
      fieldLabel: 'Registered Office Address',
      businessProfileSection: 'OPERATIONS',
      reason: 'A confirmed registered address is required on MCA and GST filings as your jurisdictional office.',
      impact: 'BLOCKS_FILING',
      affectedCategories: ['MCA', 'GST']
    });
  }

  // Existing free-text profile recommendations, folded in as lower-impact gaps.
  (business.missingRecommendations || []).forEach((rec, idx) => {
    gaps.push({
      id: `gap_${business.id}_reco_${idx}`,
      fieldKey: `missingRecommendations.${idx}`,
      fieldLabel: rec,
      businessProfileSection: 'IDENTITY',
      reason: rec,
      impact: 'IMPROVES_ACCURACY',
      affectedCategories: []
    });
  });

  return gaps;
}

export interface ComplianceHealthFacts {
  overdueCount: number;
  dueSoonCount: number;
  upcomingCount: number;
  completedCount: number;
  needsInfoCount: number;
  notApplicableCount: number;
  totalApplicable: number; // excludes NOT_APPLICABLE
  blockingGapCount: number; // DataGaps with BLOCKS_APPLICABILITY or BLOCKS_FILING
  missingRecordsCount: number;
  /** Short, concrete statements — never a bare score. Rendered as-is in the UI. */
  facts: string[];
}

/**
 * Explainable compliance-state summary. Deliberately has no numeric score:
 * every number here is a concrete, labeled count the user can trace back to
 * actual obligations or gaps, not a weighted/opaque index.
 */
export function getComplianceHealthFacts(
  items: ComplianceItem[],
  gaps: DataGap[],
  missingRecordsCount: number = 0
): ComplianceHealthFacts {
  const overdueCount = items.filter(i => i.status === 'OVERDUE').length;
  const dueSoonCount = items.filter(i => i.status === 'DUE_SOON').length;
  const upcomingCount = items.filter(i => i.status === 'UPCOMING').length;
  const completedCount = items.filter(i => i.status === 'COMPLETED').length;
  const needsInfoCount = items.filter(i => i.status === 'NEEDS_INFO').length;
  const notApplicableCount = items.filter(i => i.status === 'NOT_APPLICABLE').length;
  const blockingGapCount = gaps.filter(g => g.impact === 'BLOCKS_APPLICABILITY' || g.impact === 'BLOCKS_FILING').length;

  const facts: string[] = [];
  if (overdueCount > 0) facts.push(`${overdueCount} filing${overdueCount === 1 ? '' : 's'} overdue`);
  if (dueSoonCount > 0) facts.push(`${dueSoonCount} due within the next 7 days`);
  if (needsInfoCount > 0) facts.push(`${needsInfoCount} obligation${needsInfoCount === 1 ? '' : 's'} waiting on missing information`);
  if (blockingGapCount > 0) facts.push(`${blockingGapCount} profile gap${blockingGapCount === 1 ? '' : 's'} blocking applicability or filing`);
  if (missingRecordsCount > 0) facts.push(`${missingRecordsCount} required record${missingRecordsCount === 1 ? '' : 's'} not yet uploaded`);
  if (facts.length === 0) facts.push('No overdue filings, missing information, or blocking profile gaps right now.');

  return {
    overdueCount,
    dueSoonCount,
    upcomingCount,
    completedCount,
    needsInfoCount,
    notApplicableCount,
    totalApplicable: items.length - notApplicableCount,
    blockingGapCount,
    missingRecordsCount,
    facts
  };
}

const businessFactsForItem = (item: ComplianceItem, business?: Business) => {
  const facts: { label: string; value: string }[] = [];
  if (business) {
    facts.push({ label: 'Entity Type', value: business.entityType.replace(/_/g, ' ') });
    facts.push({ label: 'State', value: business.operations.state });
    facts.push({ label: 'Turnover Band', value: business.financialProfile.turnoverRange.replace(/_/g, ' ') });
    facts.push({ label: 'Employees', value: String(business.financialProfile.employeeCount) });
    if (item.category === 'GST' && business.registrations.gstin) {
      facts.push({ label: 'GSTIN', value: business.registrations.gstin });
    }
    if (item.category === 'INCOME_TAX' && business.registrations.tan) {
      facts.push({ label: 'TAN', value: business.registrations.tan });
    }
    if (item.category === 'MCA' && business.registrations.cin) {
      facts.push({ label: 'CIN', value: business.registrations.cin });
    }
    if (item.category === 'PAYROLL') {
      facts.push({ label: 'Monthly Payroll', value: `₹${business.financialProfile.monthlyPayrollInr.toLocaleString('en-IN')}` });
    }
  }
  return facts;
};

/** Builds the "Why does this apply?" evidence basis for a compliance obligation. */
export function getEvidenceForCompliance(item: ComplianceItem, business?: Business): EvidenceBasis {
  const isNotApplicable = item.status === 'NOT_APPLICABLE';
  return {
    id: `evidence_${item.id}`,
    subjectType: 'COMPLIANCE_APPLICABILITY',
    subjectId: item.id,
    title: item.name,
    reason: isNotApplicable ? (item.notApplicableReason || 'This obligation does not currently apply to your business.') : item.reasonApplicable,
    businessFacts: businessFactsForItem(item, business),
    procedureRef: { code: item.code, name: item.name },
    source: {
      type: 'STATUTE',
      actName: item.officialSource.actName,
      sectionOrRule: item.officialSource.sectionOrRule,
      officialGazetteRef: item.officialSource.officialGazetteRef
    },
    verificationStatus: 'VERIFIED',
    lastVerifiedAt: item.filedAt || business?.updatedAt
  };
}

/** Builds the evidence basis behind a data-completeness gap. */
export function getEvidenceForDataGap(gap: DataGap, business?: Business): EvidenceBasis {
  return {
    id: `evidence_${gap.id}`,
    subjectType: 'DATA_COMPLETENESS',
    subjectId: gap.id,
    title: gap.fieldLabel,
    reason: gap.reason,
    businessFacts: business ? [
      { label: 'Entity Type', value: business.entityType.replace(/_/g, ' ') },
      { label: 'Employees', value: String(business.financialProfile.employeeCount) },
      { label: 'State', value: business.operations.state }
    ] : [],
    source: { type: 'RULE_ENGINE', note: 'Derived from MyCA\'s statutory applicability rules for your entity type, state, and headcount.' },
    verificationStatus: 'VERIFIED'
  };
}

export function impactLabel(impact: CompletenessImpact): string {
  switch (impact) {
    case 'BLOCKS_APPLICABILITY': return 'Blocks applicability check';
    case 'BLOCKS_FILING': return 'Blocks filing';
    case 'IMPROVES_ACCURACY': return 'Improves accuracy';
  }
}

export function categoriesLabel(categories: ComplianceCategory[]): string {
  if (categories.length === 0) return 'General profile accuracy';
  return categories.map(c => c.replace('_', ' ')).join(', ');
}

/** Statuses that represent a real, currently-relevant obligation (excludes NOT_APPLICABLE). */
export function isActionableStatus(status: ComplianceStatus): boolean {
  return status !== 'NOT_APPLICABLE';
}
