import type {
  DiscrepancyValue,
  ProvenancedValue,
  RankedSourceValue,
  SourceConflict,
  SourceTier,
  SourceTierMeta
} from '../types';

/**
 * MyCA's source hierarchy, most authoritative first. One definition, used by
 * reconciliation, provenance labels, the notice explanation and Settings → Data Sources,
 * so the app never ranks sources two different ways.
 */
export const SOURCE_TIERS: SourceTierMeta[] = [
  {
    tier: 'OFFICIAL',
    rank: 1,
    label: 'Official government / authoritative data',
    short: 'Official',
    description: 'What a government portal or notice itself states (for example a GST notice or GSTR-2B). MyCA has no direct portal connection yet, so this reaches MyCA through notices and documents you record.'
  },
  {
    tier: 'ACCOUNTING',
    rank: 2,
    label: 'Connected accounting / financial data',
    short: 'Accounting',
    description: 'Books held in a connected accounting system such as TallyPrime or Zoho Books.'
  },
  {
    tier: 'UPLOADED_RECORD',
    rank: 3,
    label: 'Original uploaded business records',
    short: 'Uploaded record',
    description: 'Documents you uploaded (bank statements, registers, invoices) and values read out of them.'
  },
  {
    tier: 'USER_ENTERED',
    rank: 4,
    label: 'User-entered information',
    short: 'User-entered',
    description: 'Typed in by you or your team, such as profile fields and notes.'
  },
  {
    tier: 'AI_INTERPRETATION',
    rank: 5,
    label: 'AI-generated interpretation',
    short: 'AI interpretation',
    description: 'MyCA\'s own explanation or inference. Useful for understanding, never a substitute for the sources above.'
  }
];

const BY_TIER = new Map(SOURCE_TIERS.map(t => [t.tier, t]));

export function tierMeta(tier: SourceTier): SourceTierMeta {
  return BY_TIER.get(tier)!;
}

export function tierRank(tier: SourceTier): number {
  return tierMeta(tier).rank;
}

const ACCOUNTING_SYSTEMS = /tally|zoho|quickbooks|busy|marg/i;
const OFFICIAL_SYSTEMS = /portal|gstn|traces|mca21|epfo|esic|government/i;

/** Tier of a value that carries provenance (workflow requirements, extracted fields). */
export function tierOfProvenanced(v: Pick<ProvenancedValue, 'source' | 'reference'>): SourceTier {
  switch (v.source) {
    case 'INFERRED':
      return 'AI_INTERPRETATION';
    case 'USER_SUPPLIED':
      return 'USER_ENTERED';
    case 'EXTRACTED_FROM_RECORD':
      return v.reference?.sourceSystem && ACCOUNTING_SYSTEMS.test(v.reference.sourceSystem) ? 'ACCOUNTING' : 'UPLOADED_RECORD';
    case 'MYCA_HAS': {
      const system = v.reference?.sourceSystem ?? '';
      if (OFFICIAL_SYSTEMS.test(system)) return 'OFFICIAL';
      if (ACCOUNTING_SYSTEMS.test(system)) return 'ACCOUNTING';
      if (v.reference?.recordId) return 'UPLOADED_RECORD';
      return 'USER_ENTERED'; // profile fields were entered by the user
    }
  }
}

/** Tier of one source's value inside a reconciliation discrepancy. */
export function tierOfDiscrepancyValue(v: Pick<DiscrepancyValue, 'sourceType' | 'reference'>): SourceTier {
  const system = v.reference?.sourceSystem ?? '';
  if (v.sourceType === 'GOVERNMENT_NOTICE') return 'OFFICIAL';
  if (OFFICIAL_SYSTEMS.test(system)) return 'OFFICIAL';
  if (v.sourceType === 'ACCOUNTING_SOFTWARE' || ACCOUNTING_SYSTEMS.test(system)) return 'ACCOUNTING';
  if (v.sourceType === 'USER_ENTERED') return 'USER_ENTERED';
  return 'UPLOADED_RECORD';
}

/** Stable sort: higher-authority sources first; ties keep their original order. */
export function rankDiscrepancyValues(values: DiscrepancyValue[]): (DiscrepancyValue & { tier: SourceTier })[] {
  return values
    .map((v, i) => ({ v: { ...v, tier: tierOfDiscrepancyValue(v) }, i }))
    .sort((a, b) => tierRank(a.v.tier) - tierRank(b.v.tier) || a.i - b.i)
    .map(x => x.v);
}

/**
 * Compares what several sources say about one fact. When they disagree it reports the
 * disagreement and ranks the values; it points at the highest-authority one but never
 * chooses it — the decision stays with the user.
 */
export function compareSources<T extends string | number>(values: RankedSourceValue<T>[]): SourceConflict<T> {
  const ranked = [...values].sort((a, b) => tierRank(a.tier) - tierRank(b.tier));
  const distinct = new Set(ranked.map(v => String(v.value).trim().toLowerCase()));
  const hasConflict = distinct.size > 1;
  if (!hasConflict) {
    return { hasConflict: false, ranked, higherAuthority: ranked[0], note: 'All sources agree.' };
  }
  const top = ranked[0];
  return {
    hasConflict: true,
    ranked,
    higherAuthority: top,
    note: `Sources disagree. ${tierMeta(top.tier).short} data (${top.sourceLabel}) ranks highest, but MyCA has not chosen a value for you.`
  };
}
