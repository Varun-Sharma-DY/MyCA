/**
 * "Why does this apply?" / "View basis" domain models — the evidence trail
 * behind any applicability, requirement, or data-completeness statement
 * MyCA makes. Every such statement should be traceable to one of these.
 */

export type EvidenceSourceType =
  | 'STATUTE'         // A specific act/section/rule — the strongest, citable source
  | 'RULE_ENGINE'      // MyCA's own applicability rules, derived from verified profile facts
  | 'AI_ASSISTANT'      // MyCA AI Assistant's generated response — never authoritative
  | 'USER_INPUT';      // Something the user told MyCA directly (e.g. a self-declared answer)

export type VerificationStatus =
  | 'VERIFIED'                  // Backed by statute/rule engine against confirmed profile data
  | 'AI_GENERATED_UNVERIFIED'    // Produced by the AI assistant; not a compliance determination
  | 'PENDING_REVIEW';            // Awaiting confirmation (e.g. a CA sign-off, or missing source data)

export interface BusinessFactRef {
  label: string;
  value: string;
}

export interface EvidenceSourceRef {
  type: EvidenceSourceType;
  actName?: string;
  sectionOrRule?: string;
  officialGazetteRef?: string;
  /** Free-text description used when there is no formal statute (e.g. an internal rule or an AI answer). */
  note?: string;
}

export type EvidenceSubjectType = 'COMPLIANCE_APPLICABILITY' | 'COMPLIANCE_REQUIREMENT' | 'DATA_COMPLETENESS';

export interface EvidenceBasis {
  id: string;
  subjectType: EvidenceSubjectType;
  /** The compliance id or data-gap id this evidence explains. */
  subjectId: string;
  title: string;
  reason: string;
  businessFacts: BusinessFactRef[];
  procedureRef?: { code: string; name: string };
  source: EvidenceSourceRef;
  /** Record ids (from Business Records) that back this determination, where available. */
  supportingRecordIds?: string[];
  verificationStatus: VerificationStatus;
  lastVerifiedAt?: string;
}
