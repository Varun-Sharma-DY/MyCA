import { ComplianceCategory } from './compliance';

export type CompletenessImpact =
  | 'BLOCKS_APPLICABILITY'  // MyCA cannot determine whether obligations in the affected categories apply at all
  | 'BLOCKS_FILING'          // Applicability is known, but this specific filing can't be completed without it
  | 'IMPROVES_ACCURACY';     // Nice-to-have — refines recommendations but doesn't block anything

export type BusinessProfileSection = 'IDENTITY' | 'OPERATIONS' | 'TAX' | 'FINANCIAL' | 'MEMBERS';

export interface DataGap {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  businessProfileSection: BusinessProfileSection;
  reason: string;
  impact: CompletenessImpact;
  /** Compliance categories whose applicability/filing this gap affects. Empty = general profile improvement. */
  affectedCategories: ComplianceCategory[];
}
