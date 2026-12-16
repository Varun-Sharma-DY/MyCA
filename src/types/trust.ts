/**
 * The order in which MyCA trusts information, highest first. When two sources
 * disagree the app shows both, ranked by this order. It never silently picks one.
 */
export type SourceTier = 'OFFICIAL' | 'ACCOUNTING' | 'UPLOADED_RECORD' | 'USER_ENTERED' | 'AI_INTERPRETATION';

export interface SourceTierMeta {
  tier: SourceTier;
  /** 1 = most authoritative. */
  rank: number;
  label: string;
  short: string;
  description: string;
}

export interface RankedSourceValue<T = string> {
  tier: SourceTier;
  sourceLabel: string;
  value: T;
}

export interface SourceConflict<T = string> {
  hasConflict: boolean;
  /** Values ordered from most to least authoritative source. */
  ranked: RankedSourceValue<T>[];
  /** A pointer for the reader, not a decision: the highest-ranked source's value. */
  higherAuthority?: RankedSourceValue<T>;
  note: string;
}
