/**
 * File-system access for the structured rule dataset. This is the ONLY module that
 * knows where MyCA_database lives on disk — nothing else in the app reads a path
 * under MyCA_database directly.
 *
 * Discovery uses Vite's `import.meta.glob`, scoped to exactly
 * `MyCA_database/business-comply/research/04_rules/**\/*.json` (the folder the task
 * calls `03_rules`; the repository's own numbering has an extra `03_verified_procedures`
 * stage ahead of it — see the developer doc). Nothing under `01_raw_sources/`,
 * `02_extracted_knowledge/`, `02_procedures/` or `05_conflicts_and_review/` is globbed,
 * so none of it can ever end up in a bundle built from this module.
 *
 * Files are read as raw text (`?raw`), not as parsed JSON modules: a JSON *syntax*
 * error in one file would otherwise fail Vite's whole module graph for this glob.
 * Reading raw text and parsing it ourselves means one broken file degrades to a
 * per-file error instead of taking down the loader (see parseRuleRecordFile below).
 *
 * Dev-mode note: Vite's glob import re-evaluates when a matching file is added,
 * removed or edited (a full reload is triggered automatically) — so a newly
 * extracted rule file becomes available on the next reload, with no code change
 * anywhere in the app. In production this is resolved once at build time, so a
 * new rule file requires a rebuild — same as any other bundled asset.
 */

const RAW_RULE_FILES = import.meta.glob(
  '../../MyCA_database/business-comply/research/04_rules/**/*.json',
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const SHARED_MARKER = '/_shared/';

export interface RawRuleFile {
  /** Path relative to research/04_rules/, e.g. "gst/PROC-GST-004.json". */
  relativePath: string;
  raw: string;
}

function toRelativePath(globPath: string): string {
  const marker = 'research/04_rules/';
  const idx = globPath.indexOf(marker);
  return idx === -1 ? globPath : globPath.slice(idx + marker.length);
}

/** Every JSON file under 04_rules, split into per-procedure records and the `_shared/` registries. */
export function listRawRuleFiles(): { records: RawRuleFile[]; shared: RawRuleFile[] } {
  const records: RawRuleFile[] = [];
  const shared: RawRuleFile[] = [];
  for (const [globPath, raw] of Object.entries(RAW_RULE_FILES)) {
    const entry: RawRuleFile = { relativePath: toRelativePath(globPath), raw };
    (globPath.includes(SHARED_MARKER) ? shared : records).push(entry);
  }
  records.sort((a, b) => a.relativePath.localeCompare(b.relativePath));
  shared.sort((a, b) => a.relativePath.localeCompare(b.relativePath));
  return { records, shared };
}

export type RawParseResult =
  | { ok: true; data: unknown }
  | { ok: false; path: string; stage: 'parse'; errors: string[] };

/** See the matching note on isRuleFileInvalid in types/knowledgeBase.ts — this project's tsconfig needs an explicit predicate to narrow a discriminated union reliably. */
export function isParsedOk(r: RawParseResult): r is { ok: true; data: unknown } {
  return r.ok === true;
}
export function isParseFailure(r: RawParseResult): r is { ok: false; path: string; stage: 'parse'; errors: string[] } {
  return r.ok === false;
}

/** Parses one rule-record file's raw text. Never throws — a JSON syntax error becomes a result, not an exception. */
export function parseRawJson(path: string, raw: string): RawParseResult {
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch (e) {
    return { ok: false, path, stage: 'parse', errors: [e instanceof Error ? e.message : 'JSON.parse failed'] };
  }
}

export const ruleRepository = {
  listRawRuleFiles,
  parseRawJson
};
