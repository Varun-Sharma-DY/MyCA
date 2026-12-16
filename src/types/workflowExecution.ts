import { ProvenancedValue, SourceReference } from './provenance';
import { RecordCategory } from './records';

/** Where a workflow requirement's value is expected to come from. Data, not UI logic. */
export interface RequirementDefinition {
  id: string;
  kind: 'INFORMATION' | 'DOCUMENT';
  label: string;
  why?: string;
  /** e.g. "registrations.gstin" — read from the Business Profile. */
  profileField?: string;
  /** Stored records in these categories can satisfy this requirement. */
  recordCategories?: RecordCategory[];
  /** Extracted-field keys (from Document Intelligence) that supply this value. */
  extractedFieldKeys?: string[];
  /** MyCA can infer the value itself; the user must still confirm it. */
  inference?: 'TAX_PERIOD' | 'TURNOVER_BAND' | 'GST_SCHEME';
  /** Only the user can supply this (e.g. an acknowledgement number, DINs). */
  userEntry?: boolean;
  critical?: boolean;
  /** Match stored records regardless of their period (e.g. a notice received in a different month). */
  periodAgnostic?: boolean;
}

export type RequirementStatus =
  | 'AVAILABLE'          // MyCA has it
  | 'NEEDS_CONFIRMATION' // MyCA has/inferred/extracted it but the user must confirm
  | 'MISSING'
  | 'CONFLICTING'        // Available, but unresolved discrepancies involve it
  | 'INCOMPLETE';        // Record present but flagged for review / superseded data

export interface RequirementCheck {
  definition: RequirementDefinition;
  status: RequirementStatus;
  value?: ProvenancedValue;
  matchedRecordIds: string[];
  conflictIds: string[];
  /** Set when the value came from an extracted field, so the user can confirm/correct/reject that field. */
  fieldId?: string;
  note?: string;
}

export type WorkflowGapKind =
  | 'MISSING_INFORMATION'
  | 'MISSING_RECORD'
  | 'UNCONFIRMED_INFORMATION'
  | 'CONFLICT'
  | 'INCOMPLETE_RECORD'
  | 'PROFILE_GAP';

export interface WorkflowGap {
  id: string;
  kind: WorkflowGapKind;
  severity: 'BLOCKING' | 'REVIEW';
  title: string;
  detail: string;
  /** Deep link target inside MyCA for resolving this. */
  resolveHint: string;
  resolveTab?: 'business' | 'documents' | 'integrations';
  referenceId?: string;
}

export type WorkflowReadiness = 'BLOCKED' | 'NEEDS_ATTENTION' | 'READY_FOR_REVIEW';

export interface AccountingDataSummary {
  provider: string;
  providerName: string;
  status: string;
  lastSyncAt?: string;
  isDemoConnection: boolean;
  importedForPeriod: number;
  requiringReview: number;
  totalAmount: number;
  reviewReasons: string[];
}

export interface WorkflowEvaluation {
  requirements: RequirementCheck[];
  gaps: WorkflowGap[];
  readiness: WorkflowReadiness;
  accounting: AccountingDataSummary[];
  matchedRecordIds: string[];
}

/** What the user typed / confirmed inside a workflow. Persisted per compliance so it survives a refresh. */
export interface WorkflowDraft {
  complianceId: string;
  userValues: Record<string, string>;
  confirmedRequirementIds: string[];
  evidenceRecordIds: string[];
  updatedAt: string;
}

/** User-recorded completion. MyCA never submits anything; this is the user's statement that they did. */
export interface WorkflowCompletionRecord {
  id: string;
  businessId: string;
  complianceId: string;
  complianceCode: string;
  complianceName: string;
  periodCode?: string;
  periodLabel?: string;
  /** Date the user says the action was completed. */
  completedOn: string;
  recordedAt: string;
  recordedBy: string;
  referenceNumber: string; // acknowledgement / ARN / BSR etc, as typed by the user
  challanNumber?: string;
  amountPaid?: number;
  notes?: string;
  linkedRecordIds: string[];
  evidence: { recordId: string; recordName: string; reference?: SourceReference }[];
  userAttestation: string;
}
