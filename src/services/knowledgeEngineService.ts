import type {
  EvidenceRegistryEntry, FactRegistryEntry, KnowledgeBaseLoadReport, NumericProvenance,
  ObligationDefinition, PredicateDefinition, RuleDefinition, RuleRecord
} from '../types/knowledgeBase';
import { isParseFailure, ruleRepository } from '../repositories/ruleRepository';
import { checkReferentialIntegrity, IntegrityWarning, validateRuleRecord } from './ruleValidation';
import { isRuleFileInvalid } from '../types/knowledgeBase';

/**
 * The one clean interface the compliance engine (services/ruleComplianceEngine.ts) and
 * anything else that needs rule data is expected to call. Nothing outside this file and
 * ruleRepository.ts touches research/04_rules/ directly — see the developer doc
 * (docs/RULE_ENGINE_INTEGRATION.md) for the layering this enforces and why.
 */

export interface RuleRecordSummary {
  procedureId: string;
  procedureName: string;
  domain: string;
  confidence: RuleRecord['procedure']['confidence'];
  requiresHumanReview: boolean;
  humanReviewReasons: string[];
  ruleCount: number;
  obligationCount: number;
  lastVerified: string | null;
  sourceFiles: RuleRecord['procedure']['source_files'];
}

export interface KnowledgeBase {
  records: RuleRecord[];
  recordsById: Map<string, RuleRecord>;
  facts: FactRegistryEntry[];
  factsById: Map<string, FactRegistryEntry>;
  evidence: EvidenceRegistryEntry[];
  evidenceById: Map<string, EvidenceRegistryEntry>;
  sharedPredicates: PredicateDefinition[];
  sharedPredicatesById: Map<string, PredicateDefinition>;
  sharedNumericProvenance: NumericProvenance[];
  loadReport: KnowledgeBaseLoadReport;
  integrityWarnings: IntegrityWarning[];
}

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

/** Parses one `_shared/*.json` registry file, returning [] on any structural problem rather than throwing. */
function loadSharedArray<T>(raw: string | undefined, arrayKey: string, path: string, invalid: KnowledgeBaseLoadReport['invalidFiles']): T[] {
  if (raw === undefined) {
    invalid.push({ path, stage: 'read', errors: ['file not found in the loaded rule dataset'] });
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    const arr = isObj(parsed) ? parsed[arrayKey] : undefined;
    if (!Array.isArray(arr)) {
      invalid.push({ path, stage: 'validate', errors: [`expected an array at "${arrayKey}"`] });
      return [];
    }
    return arr as T[];
  } catch (e) {
    invalid.push({ path, stage: 'parse', errors: [e instanceof Error ? e.message : 'JSON.parse failed'] });
    return [];
  }
}

function buildKnowledgeBase(): KnowledgeBase {
  const { records: rawRecords, shared } = ruleRepository.listRawRuleFiles();
  const invalidFiles: KnowledgeBaseLoadReport['invalidFiles'] = [];

  const records: RuleRecord[] = [];
  for (const file of rawRecords) {
    const parsed = ruleRepository.parseRawJson(file.relativePath, file.raw);
    if (isParseFailure(parsed)) { invalidFiles.push({ path: parsed.path, stage: parsed.stage, errors: parsed.errors }); continue; }
    const validated = validateRuleRecord(file.relativePath, parsed.data);
    if (isRuleFileInvalid(validated)) { invalidFiles.push({ path: validated.path, stage: validated.stage, errors: validated.errors }); continue; }
    records.push(validated.record);
  }

  const byName = (name: string) => shared.find(f => f.relativePath.endsWith(name))?.raw;
  const facts = loadSharedArray<FactRegistryEntry>(byName('fact_registry.json'), 'facts', '_shared/fact_registry.json', invalidFiles);
  const evidence = loadSharedArray<EvidenceRegistryEntry>(byName('evidence_registry.json'), 'evidence', '_shared/evidence_registry.json', invalidFiles);
  const sharedPredicates = loadSharedArray<PredicateDefinition>(byName('predicates.json'), 'predicates', '_shared/predicates.json', invalidFiles);
  const sharedNumericProvenance = loadSharedArray<NumericProvenance>(byName('predicates.json'), 'numeric_provenance', '_shared/predicates.json', invalidFiles);

  const integrityWarnings = checkReferentialIntegrity(records, { facts, evidence, predicates: sharedPredicates });

  return {
    records,
    recordsById: new Map(records.map(r => [r.record_id, r])),
    facts,
    factsById: new Map(facts.map(f => [f.fact_id, f])),
    evidence,
    evidenceById: new Map(evidence.map(e => [e.evidence_type_id, e])),
    sharedPredicates,
    sharedPredicatesById: new Map(sharedPredicates.map(p => [p.predicate_id, p])),
    sharedNumericProvenance,
    integrityWarnings,
    loadReport: {
      rootPath: 'MyCA_database/business-comply/research/04_rules',
      totalFiles: rawRecords.length + shared.length,
      loadedRecords: records.length,
      invalidFiles,
      loadedAt: new Date().toISOString()
    }
  };
}

let cached: KnowledgeBase | null = null;

/** Resolves a predicate_id, checking a record's own local predicates before the shared registry. */
export function resolvePredicate(kb: KnowledgeBase, record: RuleRecord | undefined, predicateId: string): PredicateDefinition | undefined {
  return record?.predicates?.find(p => p.predicate_id === predicateId) ?? kb.sharedPredicatesById.get(predicateId);
}

/** Resolves a numeric_provenance id, checking a record's own entries before the shared (predicate-level) ones. */
export function resolveProvenance(kb: KnowledgeBase, record: RuleRecord | undefined, provId: string): NumericProvenance | undefined {
  return record?.numeric_provenance.find(p => p.prov_id === provId) ?? kb.sharedNumericProvenance.find(p => p.prov_id === provId);
}

export const knowledgeEngineService = {
  /** Builds (once) and returns the in-memory knowledge base. Never throws — malformed files are reported, not fatal. */
  load(): KnowledgeBase {
    cached ??= buildKnowledgeBase();
    return cached;
  },

  /** Forces a rebuild — used by tests and by anything that needs to observe a freshly-added file mid-process. */
  reload(): KnowledgeBase {
    cached = buildKnowledgeBase();
    return cached;
  },

  getLoadReport(): KnowledgeBaseLoadReport {
    return this.load().loadReport;
  },

  getIntegrityWarnings(): IntegrityWarning[] {
    return this.load().integrityWarnings;
  },

  listRuleRecords(): RuleRecordSummary[] {
    return this.load().records.map(r => ({
      procedureId: r.record_id,
      procedureName: r.procedure.procedure_name,
      domain: r.procedure.domain,
      confidence: r.procedure.confidence,
      requiresHumanReview: !!r.procedure.requires_human_review,
      humanReviewReasons: r.procedure.human_review_reasons ?? [],
      ruleCount: r.rules.length,
      obligationCount: r.obligations.length,
      lastVerified: r.procedure.last_verified ?? null,
      sourceFiles: r.procedure.source_files
    }));
  },

  getRuleRecord(procedureId: string): RuleRecord | undefined {
    return this.load().recordsById.get(procedureId);
  },

  listRules(): { record: RuleRecord; rule: RuleDefinition }[] {
    return this.load().records.flatMap(record => record.rules.map(rule => ({ record, rule })));
  },

  getRule(ruleId: string): { record: RuleRecord; rule: RuleDefinition } | undefined {
    return this.listRules().find(r => r.rule.rule_id === ruleId);
  },

  listObligations(): { record: RuleRecord; obligation: ObligationDefinition }[] {
    return this.load().records.flatMap(record => record.obligations.map(obligation => ({ record, obligation })));
  },

  getObligation(obligationId: string): { record: RuleRecord; obligation: ObligationDefinition } | undefined {
    return this.listObligations().find(o => o.obligation.obligation_id === obligationId);
  },

  getFact(factId: string): FactRegistryEntry | undefined {
    return this.load().factsById.get(factId);
  },

  getEvidenceType(evidenceTypeId: string): EvidenceRegistryEntry | undefined {
    return this.load().evidenceById.get(evidenceTypeId);
  },

  getPredicate(procedureId: string | undefined, predicateId: string): PredicateDefinition | undefined {
    const kb = this.load();
    return resolvePredicate(kb, procedureId ? kb.recordsById.get(procedureId) : undefined, predicateId);
  },

  /** Provenance for one numeric figure — the source file, section and literal a rule/obligation figure was read from. */
  getProvenance(procedureId: string | undefined, provId: string): NumericProvenance | undefined {
    const kb = this.load();
    return resolveProvenance(kb, procedureId ? kb.recordsById.get(procedureId) : undefined, provId);
  },

  getCaveat(procedureId: string, caveatId: string) {
    return this.getRuleRecord(procedureId)?.caveats.find(c => c.caveat_id === caveatId);
  }
};
