/**
 * Compliance Domain Models & Guided Workflows
 */

export type ComplianceCategory = 'GST' | 'INCOME_TAX' | 'MCA' | 'PAYROLL' | 'OTHER';

export type ComplianceFrequency = 'MONTHLY' | 'QUARTERLY' | 'HALF_YEARLY' | 'ANNUAL' | 'EVENT_BASED';

export type ComplianceStatus = 'OVERDUE' | 'DUE_SOON' | 'UPCOMING' | 'COMPLETED' | 'NEEDS_INFO' | 'NOT_APPLICABLE';

export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  description: string;
  requiredInformation: string[];
  requiredDocuments: string[];
  warnings?: string[];
  portalActionLink?: {
    name: string;
    url: string;
  };
  requiresProfessionalAssistance?: boolean;
  professionalAssistanceReason?: string;
}

export interface ComplianceSource {
  actName: string;
  sectionOrRule: string;
  officialGazetteRef?: string;
  summary: string;
}

export interface ComplianceItem {
  id: string;
  businessId: string;
  procedureId: string;
  name: string;
  code: string;
  category: ComplianceCategory;
  status: ComplianceStatus;
  dueDate: string; // ISO date YYYY-MM-DD
  daysRemaining: number;
  frequency: ComplianceFrequency;
  priority: Priority;
  reasonApplicable: string;
  requiredInformation: string[];
  requiredDocuments: string[];
  statutoryAuthority: string;
  estimatedPenaltyPerDay?: string;
  officialSource: ComplianceSource;
  workflowSteps: WorkflowStep[];
  filedAt?: string;
  acknowledgementNumber?: string;
  challanNumber?: string;
  filedBy?: string;
  verifiedByCa?: boolean;

  /**
   * The user's preferred cadence for collecting/uploading source records for
   * this obligation (e.g. "Weekly, every Monday"). Distinct from `frequency`,
   * which is the statutory filing frequency — collection cadence is a
   * user preference, filing frequency is fixed by law.
   */
  recordCollectionCadence?: string;
  /** True for MONTHLY/QUARTERLY/HALF_YEARLY/ANNUAL obligations that recur automatically each cycle. */
  isRecurring?: boolean;
  /** For a recurring obligation, when the next cycle's filing opens up after this one. */
  nextOccurrenceDate?: string;
  /** Present when status is NEEDS_INFO — the specific business facts blocking applicability/filing. */
  missingInfoFields?: string[];
  /** Present when status is NOT_APPLICABLE — why this obligation doesn't apply right now. */
  notApplicableReason?: string;
  /**
   * The business period this filing/action covers (e.g. April 2026 for a monthly return),
   * as opposed to `dueDate`, which is when it must be done. Used to pick the right records.
   */
  relevantPeriod?: { code: string; label: string };
}

export interface FilingSubmissionPayload {
  complianceId: string;
  filingDate: string;
  acknowledgementNumber: string;
  challanAmount?: number;
  challanNumber?: string;
  supportingDocumentIds: string[];
  notes?: string;
}
