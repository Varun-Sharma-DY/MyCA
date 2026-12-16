export type SearchResultType = 'COMPLIANCE' | 'RECORD' | 'DOCUMENT' | 'BUSINESS_INFO';

/** Mirrors Sidebar's NavTab values, duplicated here to avoid a types -> components dependency. */
export type SearchNavTarget = 'home' | 'compliance' | 'calendar' | 'documents' | 'integrations' | 'business' | 'more';

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle?: string;
  description?: string;
  matchedOn?: string;
  navigateTab: SearchNavTarget;
  /** Present for COMPLIANCE results, so the caller can open its workflow directly. */
  complianceId?: string;
}
