export type SearchResultType = 'COMPLIANCE' | 'NOTICE' | 'RECORD' | 'DOCUMENT' | 'BUSINESS_INFO';

/** Mirrors Sidebar's NavTab values, duplicated here to avoid a types -> components dependency. */
export type SearchNavTarget = 'home' | 'compliance' | 'calendar' | 'documents' | 'integrations' | 'business' | 'more' | 'notices';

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
  /** Present for NOTICE results. */
  noticeId?: string;
  /** Character ranges of the title / subtitle that matched the query, for highlighting. */
  titleRanges?: [number, number][];
  subtitleRanges?: [number, number][];
}

/** An entity the user recently opened, shown in search before they type. */
export interface RecentItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle?: string;
  navigateTab: SearchNavTarget;
  complianceId?: string;
  noticeId?: string;
  openedAt: string;
}
