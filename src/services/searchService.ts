import { ComplianceItem, DocumentRecord, BusinessRecordItem, Business, SearchResultItem, GovernmentNotice } from '../types';

export interface SearchScope {
  compliances: ComplianceItem[];
  documents: DocumentRecord[];
  records: BusinessRecordItem[];
  business: Business | null;
  /** Optional: notices the current user is allowed to see. */
  notices?: GovernmentNotice[];
  /**
   * Whether registration identifiers (PAN, GSTIN, TAN, CIN) may be matched
   * and shown. Defaults to true; pass false for roles that only see masked
   * identifiers, so search can never reveal them.
   */
  includeIdentifiers?: boolean;
}

/* ------------------------------------------------------------------
   Text matching
   ------------------------------------------------------------------ */

/** Lower-case, strip accents, and treat punctuation as word breaks ("GSTR-1" ≈ "gstr 1"). */
export function normalize(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Optimal-string-alignment distance (Levenshtein + adjacent transpositions), with an early exit. */
export function editDistance(a: string, b: string, max = 3): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev2 = new Array(b.length + 1).fill(0);
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      cur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    for (let j = 0; j <= b.length; j++) prev2[j] = prev[j];
    prev = cur;
  }
  return prev[b.length];
}

/** Typos tolerated for a query word of this length: none for short words, then 1, then 2. */
function allowedTypos(len: number): number {
  if (len < 4) return 0;
  if (len < 8) return 1;
  return 2;
}

/** Domain vocabulary: abbreviations and the words people actually type for them. */
const SYNONYM_GROUPS: string[][] = [
  ['gst', 'goods and services tax', 'gstr', 'gstin'],
  ['tds', 'tax deducted at source', 'withholding'],
  ['tcs', 'tax collected at source'],
  ['pf', 'epf', 'epfo', 'provident fund'],
  ['esi', 'esic', 'employee state insurance', 'employees state insurance'],
  ['itr', 'income tax return', 'income tax'],
  ['roc', 'mca', 'ministry of corporate affairs', 'company law', 'companies act'],
  ['pt', 'professional tax', 'ptrc', 'ptec'],
  ['payroll', 'salary', 'salaries', 'wages'],
  ['invoice', 'invoices', 'bill', 'bills', 'sales register'],
  ['itc', 'input tax credit', 'purchase register'],
  ['pan', 'permanent account number'],
  ['tan', 'tax deduction account number'],
  ['cin', 'corporate identification number', 'corporate identity number'],
  ['msme', 'udyam'],
  ['return', 'filing', 'returns', 'filings'],
  ['deadline', 'due date', 'due'],
  ['bank', 'bank statement', 'bank account'],
  ['notice', 'notices', 'demand', 'show cause']
];

const SYNONYMS = new Map<string, string[]>();
for (const group of SYNONYM_GROUPS) {
  const normalized = group.map(normalize);
  for (const term of normalized) {
    SYNONYMS.set(term, Array.from(new Set([...(SYNONYMS.get(term) ?? []), ...normalized.filter(t => t !== term)])));
  }
}

interface FieldText {
  text: string;
  /** Title fields count for more than descriptive ones. */
  weight: number;
}

/**
 * Scores how well every word of the query is found across the given fields.
 * Returns 0 when any query word is missing (all words must match).
 */
function scoreFields(queryNorm: string, queryWords: string[], fields: FieldText[]): number {
  const prepared = fields
    .filter(f => !!f.text)
    .map(f => ({ norm: normalize(f.text), weight: f.weight }))
    .filter(f => f.norm.length > 0);
  if (prepared.length === 0) return 0;

  let total = 0;

  // Whole-phrase match is the strongest signal.
  for (const f of prepared) {
    if (f.norm === queryNorm) { total += 14 * f.weight; break; }
    if (f.norm.includes(queryNorm)) { total += (f.norm.startsWith(queryNorm) ? 10 : 8) * f.weight; break; }
  }

  for (const word of queryWords) {
    let best = 0;
    for (const f of prepared) {
      const words = f.norm.split(' ');
      // exact word / prefix / substring
      if (words.includes(word)) best = Math.max(best, 4 * f.weight);
      else if (words.some(w => w.startsWith(word))) best = Math.max(best, 3.4 * f.weight);
      else if (f.norm.includes(word)) best = Math.max(best, 2.6 * f.weight);
      if (best >= 4 * f.weight) continue;

      // synonyms
      const alts = SYNONYMS.get(word);
      if (alts && alts.some(alt => f.norm.includes(alt))) best = Math.max(best, 2.4 * f.weight);

      // typo tolerance against whole words and against word prefixes (partially typed words)
      const allowed = allowedTypos(word.length);
      if (allowed > 0) {
        for (const w of words) {
          if (w.length < 3) continue;
          const d = Math.min(
            editDistance(word, w, allowed),
            w.length > word.length ? editDistance(word, w.slice(0, word.length), allowed) : allowed + 1
          );
          if (d <= allowed) best = Math.max(best, (d === 1 ? 1.8 : 1.3) * f.weight);
        }
      }
    }
    if (best === 0) return 0;
    total += best;
  }
  return total;
}

/** True when every word of `query` is found (with typo and synonym tolerance) in `texts`. */
export function matchesQuery(query: string, texts: string[]): boolean {
  const queryNorm = normalize(query);
  if (!queryNorm) return false;
  return scoreFields(queryNorm, queryNorm.split(' ').filter(Boolean), texts.map(text => ({ text, weight: 1 }))) > 0;
}

/**
 * Character ranges in `text` that match the query (whole words, prefixes,
 * substrings or near-misses), for highlighting. Merged and sorted.
 */
export function matchRanges(text: string, query: string): [number, number][] {
  const words = normalize(query).split(' ').filter(Boolean);
  if (!text || words.length === 0) return [];
  const lower = text.toLowerCase();
  const ranges: [number, number][] = [];

  // Locate each word-like token in the original text.
  const tokenRe = /[A-Za-z0-9À-ɏ]+/g;
  let m: RegExpExecArray | null;
  const tokens: { start: number; end: number; norm: string }[] = [];
  while ((m = tokenRe.exec(text))) tokens.push({ start: m.index, end: m.index + m[0].length, norm: normalize(m[0]) });

  for (const word of words) {
    let found = false;
    let from = 0;
    let idx: number;
    while (word.length >= 1 && (idx = lower.indexOf(word, from)) >= 0) {
      ranges.push([idx, idx + word.length]);
      found = true;
      from = idx + word.length;
    }
    if (found) continue;
    const allowed = allowedTypos(word.length);
    if (allowed === 0) continue;
    for (const t of tokens) {
      if (t.norm.length < 3) continue;
      const d = Math.min(editDistance(word, t.norm, allowed), t.norm.length > word.length ? editDistance(word, t.norm.slice(0, word.length), allowed) : allowed + 1);
      if (d <= allowed) ranges.push([t.start, t.end]);
    }
  }

  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const r of ranges) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([r[0], r[1]]);
  }
  return merged;
}

/* ------------------------------------------------------------------
   Search
   ------------------------------------------------------------------ */

const TYPE_ORDER: Record<SearchResultItem['type'], number> = { COMPLIANCE: 0, NOTICE: 1, RECORD: 2, DOCUMENT: 3, BUSINESS_INFO: 4 };

/**
 * Global search across compliance obligations, procedures, records,
 * documents, notices and business profile facts. Pure function over
 * already-loaded data — the caller is responsible for fetching each
 * collection via its own service and for passing only data the current
 * user is permitted to see.
 *
 * Matching is case-insensitive, punctuation-insensitive, tolerant of small
 * typos ("gstr3d" → GSTR-3B, "reconcilation" → Reconciliation), understands
 * common compliance abbreviations ("pf" → Provident Fund), and requires
 * every query word to match somewhere in the item.
 */
export const searchService = {
  search(query: string, scope: SearchScope): SearchResultItem[] {
    const q = query.trim();
    if (q.length < 2) return [];
    const queryNorm = normalize(q);
    if (!queryNorm) return [];
    const queryWords = queryNorm.split(' ').filter(Boolean);

    const scored: { item: SearchResultItem; score: number }[] = [];
    const add = (item: SearchResultItem, score: number) => {
      if (score > 0) scored.push({ item: { ...item, titleRanges: matchRanges(item.title, q), subtitleRanges: item.subtitle ? matchRanges(item.subtitle, q) : undefined }, score });
    };

    for (const item of scope.compliances) {
      const score = scoreFields(queryNorm, queryWords, [
        { text: item.code, weight: 1.6 },
        { text: item.name, weight: 1.5 },
        { text: item.category, weight: 1 },
        { text: item.statutoryAuthority, weight: 0.8 },
        { text: item.officialSource?.actName, weight: 0.7 },
        { text: item.reasonApplicable, weight: 0.6 }
      ]);
      add({
        id: `compliance_${item.id}`,
        type: 'COMPLIANCE',
        title: item.name,
        subtitle: `${item.code} • ${item.category.replace('_', ' ')} • ${item.status.replace('_', ' ')}`,
        description: item.reasonApplicable,
        matchedOn: item.name,
        navigateTab: 'compliance',
        complianceId: item.id
      }, score);
    }

    for (const doc of scope.documents) {
      const score = scoreFields(queryNorm, queryWords, [
        { text: doc.name, weight: 1.5 },
        { text: doc.category, weight: 0.9 },
        { text: doc.type, weight: 0.8 },
        { text: (doc.tags || []).join(' '), weight: 0.9 },
        { text: doc.associatedComplianceName ?? '', weight: 0.6 }
      ]);
      add({
        id: `document_${doc.id}`,
        type: 'DOCUMENT',
        title: doc.name,
        subtitle: `${doc.category.replace(/_/g, ' ')} • ${doc.status.replace(/_/g, ' ')}`,
        description: doc.associatedComplianceName ? `Linked to ${doc.associatedComplianceName}` : undefined,
        matchedOn: doc.name,
        navigateTab: 'documents'
      }, score);
    }

    for (const rec of scope.records) {
      const score = scoreFields(queryNorm, queryWords, [
        { text: rec.name, weight: 1.5 },
        { text: rec.category, weight: 0.9 },
        { text: rec.subcategory, weight: 0.9 },
        { text: rec.accountSource, weight: 1.1 },
        { text: rec.period?.label, weight: 0.8 },
        { text: (rec.tags || []).join(' '), weight: 0.8 }
      ]);
      add({
        id: `record_${rec.id}`,
        type: 'RECORD',
        title: rec.name,
        subtitle: `${rec.category.replace(/_/g, ' ')} • ${rec.period.label}`,
        description: rec.accountSource,
        matchedOn: rec.name,
        navigateTab: 'documents'
      }, score);
    }

    for (const n of scope.notices ?? []) {
      const score = scoreFields(queryNorm, queryWords, [
        { text: n.title, weight: 1.5 },
        { text: n.referenceNumber, weight: 1.4 },
        { text: n.authority, weight: 0.9 },
        { text: n.category, weight: 0.8 },
        { text: n.periodLabel ?? '', weight: 0.7 },
        { text: 'notice', weight: 0.5 }
      ]);
      add({
        id: `notice_${n.id}`,
        type: 'NOTICE',
        title: n.title,
        subtitle: `Ref ${n.referenceNumber} • ${n.status.replace(/_/g, ' ').toLowerCase()}`,
        matchedOn: n.title,
        navigateTab: 'notices',
        noticeId: n.id
      }, score);
    }

    if (scope.business) {
      const b = scope.business;
      const showIds = scope.includeIdentifiers !== false;
      const facts: { label: string; value?: string; identifier?: boolean }[] = [
        { label: 'Legal Name', value: b.legalName },
        { label: 'Trade Name', value: b.tradeName },
        { label: 'Entity Type', value: b.entityType.replace(/_/g, ' ') },
        { label: 'PAN', value: b.registrations.pan, identifier: true },
        { label: 'GSTIN', value: b.registrations.gstin, identifier: true },
        { label: 'TAN', value: b.registrations.tan, identifier: true },
        { label: 'CIN', value: b.registrations.cin, identifier: true },
        { label: 'Industry', value: b.operations.industry },
        { label: 'Registered Address', value: b.operations.registeredAddress },
        { label: 'State', value: b.operations.state }
      ];
      for (const fact of facts) {
        if (!fact.value || (fact.identifier && !showIds)) continue;
        const score = scoreFields(queryNorm, queryWords, [
          { text: fact.value, weight: 1.2 },
          { text: fact.label, weight: 0.5 }
        ]);
        // A label-only match ("pan") is useful, but must not outrank value matches.
        add({
          id: `business_${fact.label}`,
          type: 'BUSINESS_INFO',
          title: fact.label,
          subtitle: fact.value,
          navigateTab: 'business'
        }, score);
      }
    }

    return scored
      .sort((a, b) => b.score - a.score || TYPE_ORDER[a.item.type] - TYPE_ORDER[b.item.type])
      .slice(0, 40)
      .map(s => s.item);
  }
};
