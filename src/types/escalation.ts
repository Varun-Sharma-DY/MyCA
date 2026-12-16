export type EscalationTrigger =
  | 'PROFESSIONAL_JUDGMENT'
  | 'CERTIFICATION'
  | 'REPRESENTATION'
  | 'LITIGATION'
  | 'COMPLEX_NOTICE'
  | 'UNSUPPORTED';

/** NOT_NEEDED is the normal case — most obligations do not need a professional. */
export type EscalationLevel = 'NOT_NEEDED' | 'RECOMMENDED' | 'REQUIRED';

export interface EscalationReason {
  trigger: EscalationTrigger;
  title: string;
  detail: string;
}

export interface EscalationAssessment {
  level: EscalationLevel;
  reasons: EscalationReason[];
  /** What MyCA already holds for this compliance. */
  availableInformation: string[];
  availableRecords: { id: string; name: string }[];
  /** What is still unresolved. */
  unresolved: string[];
  /** What a professional may need to review. */
  reviewerChecklist: string[];
  procedure: { code: string; name: string; authority: string };
}

export type EscalationRequestStatus =
  | 'PREPARED'            // Handoff package built in MyCA; nothing has been sent
  | 'SHARED_BY_USER';     // The user states they passed it to their professional

export interface EscalationRequest {
  id: string;
  businessId: string;
  complianceId: string;
  createdAt: string;
  createdBy: string;
  status: EscalationRequestStatus;
  level: EscalationLevel;
  summary: string;
  professionalName?: string;
  sharedAt?: string;
  userNote?: string;
}
