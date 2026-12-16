import type {
  Caveat, ConditionNode, ConfidenceLevel, EvidenceRegistryEntry, FactRegistryEntry,
  LoadedRuleFile, ObligationDefinition, PredicateDefinition, RuleDefinition, RuleRecord
} from '../types/knowledgeBase';
import { isConditionBranch, isConditionCountLeaf, isConditionPredicateRef } from '../types/knowledgeBase';

/**
 * Runtime-safety validation for one already-JSON-parsed rule record. This is deliberately
 * a smaller check than `MyCA_database/business-comply/tools/rules/validate.js` (the
 * authoring-time tool): it does not re-read arbitrary research markdown files to verify a
 * numeric literal (that is a research-QA step, already run before a file is committed, and
 * the runtime has no business re-parsing 01_raw_sources/02_procedures anyway). What this
 * DOES enforce, because a corrupt or half-written file must never reach the engine silently:
 *
 *  - every field the engine actually depends on is present and of the right shape;
 *  - confidence is one of the five defined tiers — never an invented sixth value;
 *  - the two structural safety invariants from `tools/rules/README.md` §"Confidence mapping"
 *    that the engine's own correctness relies on (PROFESSIONAL_REVIEW implies
 *    professional_review_required; REQUIRES_VERIFICATION implies a caveat or conflict
 *    reference) — this is the same hard constraint confidence_and_conflict_schema.json
 *    calls out, enforced here structurally rather than left to UI discipline.
 */

const CONFIDENCE_LEVELS: ConfidenceLevel[] = [
  'VERIFIED_PRIMARY', 'SUPPORTED_PRIMARY', 'SECONDARY_SUPPORTED', 'REQUIRES_VERIFICATION', 'PROFESSIONAL_REVIEW'
];

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}
function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.length > 0;
}
function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every(x => typeof x === 'string');
}

function checkConfidence(errors: string[], where: string, value: unknown, requiresVerification: unknown, professionalReviewRequired: unknown, caveatIds: unknown, conflictRefs: unknown) {
  if (typeof value !== 'string' || !CONFIDENCE_LEVELS.includes(value as ConfidenceLevel)) {
    errors.push(`${where}: confidence "${String(value)}" is not one of the defined tiers`);
    return;
  }
  if (value === 'VERIFIED_PRIMARY') {
    errors.push(`${where}: confidence VERIFIED_PRIMARY is never assigned by this dataset's own research protocol (no procedure has passed a source-verification pass)`);
  }
  if (value === 'PROFESSIONAL_REVIEW' && professionalReviewRequired !== true) {
    errors.push(`${where}: confidence PROFESSIONAL_REVIEW requires professional_review_required=true`);
  }
  if (value === 'REQUIRES_VERIFICATION') {
    const hasCaveat = isStringArray(caveatIds) && caveatIds.length > 0;
    const hasConflict = isStringArray(conflictRefs) && conflictRefs.length > 0;
    if (!hasCaveat && !hasConflict) {
      errors.push(`${where}: confidence REQUIRES_VERIFICATION requires at least one caveat_id or conflict_ref`);
    }
  }
  if (requiresVerification !== undefined && typeof requiresVerification !== 'boolean') {
    errors.push(`${where}: requires_verification must be a boolean`);
  }
  if (typeof professionalReviewRequired !== 'boolean') {
    errors.push(`${where}: professional_review_required must be a boolean`);
  }
}

function checkSrc(errors: string[], where: string, src: unknown) {
  if (!isObject(src) || !isNonEmptyString(src.file) || !isNonEmptyString(src.section)) {
    errors.push(`${where}: src.file and src.section are required`);
  }
}

function checkRule(errors: string[], recordId: string, rule: unknown, index: number) {
  const where = `${recordId}.rules[${index}]`;
  if (!isObject(rule)) { errors.push(`${where}: not an object`); return; }
  const r = rule as Partial<RuleDefinition> & Record<string, unknown>;
  if (!isNonEmptyString(r.rule_id) || !/^RULE-[A-Z0-9]+-[0-9]+-[0-9]+$/.test(r.rule_id)) errors.push(`${where}: rule_id missing or malformed`);
  if (!isNonEmptyString(r.procedure_id)) errors.push(`${where}: procedure_id missing`);
  if (!isNonEmptyString(r.rule_version) || !/^\d+\.\d+\.\d+$/.test(r.rule_version)) errors.push(`${where}: rule_version missing or not semver`);
  if (!isNonEmptyString(r.title)) errors.push(`${where}: title missing`);
  if (typeof r.priority !== 'number') errors.push(`${where}: priority must be a number`);
  if (!isObject(r.conditions)) errors.push(`${where}: conditions must be a condition tree`);
  if (!isStringArray(r.inputs)) errors.push(`${where}: inputs must be a string array`);
  if (!isObject(r.outputs) || !isStringArray((r.outputs as any).obligation_ids) || (r.outputs as any).obligation_ids.length === 0) {
    errors.push(`${where}: outputs.obligation_ids must be a non-empty string array`);
  }
  checkSrc(errors, where, r.src);
  checkConfidence(errors, where, r.confidence, r.requires_verification, r.professional_review_required, r.caveat_ids, r.conflict_refs);
}

function checkObligation(errors: string[], recordId: string, obligation: unknown, index: number) {
  const where = `${recordId}.obligations[${index}]`;
  if (!isObject(obligation)) { errors.push(`${where}: not an object`); return; }
  const o = obligation as Partial<ObligationDefinition> & Record<string, unknown>;
  if (!isNonEmptyString(o.obligation_id) || !/^OBL-[A-Z0-9-]+$/.test(o.obligation_id)) errors.push(`${where}: obligation_id missing or malformed`);
  if (!isNonEmptyString(o.procedure_id)) errors.push(`${where}: procedure_id missing`);
  if (!isNonEmptyString(o.title)) errors.push(`${where}: title missing`);
  if (!isNonEmptyString(o.action)) errors.push(`${where}: action missing`);
  const kinds = ['FILING', 'ACTION', 'PAYMENT', 'RECORD_KEEPING', 'RISK_WINDOW', 'REVIEW'];
  if (typeof o.obligation_kind !== 'string' || !kinds.includes(o.obligation_kind)) errors.push(`${where}: obligation_kind invalid`);
  if (!isObject(o.responsible_party) || typeof (o.responsible_party as any).party !== 'string') errors.push(`${where}: responsible_party.party missing`);
  if (!Array.isArray(o.applicable_entity_types)) errors.push(`${where}: applicable_entity_types must be an array`);
  if (!isObject(o.instance_scope) || !['entity', 'person'].includes((o.instance_scope as any).level)) errors.push(`${where}: instance_scope.level invalid`);
  const freqs = ['MONTHLY', 'QUARTERLY', 'ANNUAL', 'EVENT_BASED', 'ONE_TIME', 'CONTINUOUS', 'TRIENNIAL'];
  if (typeof o.frequency !== 'string' || !freqs.includes(o.frequency)) errors.push(`${where}: frequency invalid`);
  if (!isObject(o.deadline) || typeof (o.deadline as any).deadline_type !== 'string' || typeof (o.deadline as any).determinability !== 'string') {
    errors.push(`${where}: deadline.deadline_type and deadline.determinability are required`);
  }
  checkSrc(errors, where, o.src);
  checkConfidence(errors, where, o.confidence, o.requires_verification, o.professional_review_required, o.caveat_ids, o.conflict_refs);

  for (const p of (Array.isArray(o.penalties) ? o.penalties : [])) {
    if (isObject(p) && (p.amount_min != null || p.amount_max != null) && !(isStringArray(p.prov) && p.prov.length > 0)) {
      errors.push(`${where}: penalty ${String((p as any).penalty_id)} states an amount without numeric_provenance`);
    }
  }
}

/** Structural validation of one already-parsed rule-record object. Never throws. */
export function validateRuleRecord(path: string, data: unknown): LoadedRuleFile {
  const errors: string[] = [];
  if (!isObject(data)) return { ok: false, path, stage: 'validate', errors: ['file is not a JSON object'] };

  if (data.schema_version !== '1.1.0') errors.push(`schema_version "${String(data.schema_version)}" is not the supported "1.1.0"`);
  const recordId = isNonEmptyString(data.record_id) ? data.record_id : '(missing record_id)';
  if (!isNonEmptyString(data.record_id)) errors.push('record_id missing');
  if (!isObject(data.procedure) || data.procedure.procedure_id !== data.record_id) {
    errors.push('procedure.procedure_id must equal record_id');
  }
  for (const key of ['facts_used', 'rules', 'obligations', 'numeric_provenance', 'caveats', 'not_converted'] as const) {
    if (!Array.isArray(data[key])) errors.push(`${key} must be an array`);
  }
  if (Array.isArray(data.rules)) data.rules.forEach((r, i) => checkRule(errors, recordId, r, i));
  if (Array.isArray(data.obligations)) data.obligations.forEach((o, i) => checkObligation(errors, recordId, o, i));

  if (errors.length > 0) return { ok: false, path, stage: 'validate', errors };
  return { ok: true, path, record: data as unknown as RuleRecord };
}

/* --------------------------------------------------- condition-tree walking */

/** Every fact_id and predicate ref a condition tree touches, recursively. Used by both validation and evaluation. */
export function collectConditionRefs(node: ConditionNode, facts = new Set<string>(), predicates = new Set<string>()): { facts: Set<string>; predicates: Set<string> } {
  if (isConditionBranch(node)) {
    for (const child of node.children) collectConditionRefs(child, facts, predicates);
  } else if (isConditionPredicateRef(node)) {
    predicates.add(node.ref);
  } else if (isConditionCountLeaf(node)) {
    facts.add(node.count.collection_fact);
    collectConditionRefs(node.count.where, facts, predicates);
  } else {
    facts.add(node.fact);
    if (typeof node.value === 'object' && node.value !== null && !Array.isArray(node.value) && 'fact' in node.value) {
      facts.add((node.value as { fact: string }).fact);
    }
  }
  return { facts, predicates };
}

/* ------------------------------------------------------ referential integrity */

export interface IntegrityWarning {
  recordId: string;
  message: string;
}

/**
 * Cross-record referential checks that need the whole loaded dataset (a rule's fact
 * refs against the shared fact registry, a predicate ref against shared+local
 * predicates, a caveat_id against the record's own caveats). Never blocks loading —
 * an unresolved reference is surfaced as a warning, not a crash, because a partially
 * wired record is still more useful exposed-with-a-warning than hidden entirely.
 */
export function checkReferentialIntegrity(
  records: RuleRecord[],
  registries: { facts: FactRegistryEntry[]; evidence: EvidenceRegistryEntry[]; predicates: PredicateDefinition[] }
): IntegrityWarning[] {
  const warnings: IntegrityWarning[] = [];
  const factIds = new Set(registries.facts.map(f => f.fact_id));
  const evidenceIds = new Set(registries.evidence.map(e => e.evidence_type_id));
  const sharedPredicateIds = new Set(registries.predicates.map(p => p.predicate_id));
  const allObligationIds = new Set(records.flatMap(r => r.obligations.map(o => o.obligation_id)));

  for (const record of records) {
    const localPredicateIds = new Set((record.predicates ?? []).map(p => p.predicate_id));
    const localCaveatIds = new Set(record.caveats.map(c => c.caveat_id));

    const check = (node: ConditionNode | undefined) => {
      if (!node) return;
      const { facts, predicates } = collectConditionRefs(node);
      for (const f of facts) if (!factIds.has(f)) warnings.push({ recordId: record.record_id, message: `references unknown fact_id "${f}"` });
      for (const p of predicates) if (!sharedPredicateIds.has(p) && !localPredicateIds.has(p)) warnings.push({ recordId: record.record_id, message: `references unknown predicate "${p}"` });
    };

    for (const rule of record.rules) {
      check(rule.conditions);
      for (const exc of rule.exceptions ?? []) check(exc.condition);
      for (const obligationId of rule.outputs.obligation_ids) {
        if (!allObligationIds.has(obligationId)) warnings.push({ recordId: record.record_id, message: `rule ${rule.rule_id} outputs unknown obligation_id "${obligationId}"` });
      }
      for (const cid of rule.caveat_ids ?? []) if (!localCaveatIds.has(cid)) warnings.push({ recordId: record.record_id, message: `rule ${rule.rule_id} references unknown caveat_id "${cid}"` });
    }
    for (const obligation of record.obligations) {
      check(obligation.trigger ?? undefined);
      check(obligation.instance_scope.where);
      for (const evidenceId of [...(obligation.required_evidence ?? []), ...(obligation.evidence_produced ?? [])]) {
        if (!evidenceIds.has(evidenceId)) warnings.push({ recordId: record.record_id, message: `obligation ${obligation.obligation_id} references unknown evidence_type_id "${evidenceId}"` });
      }
      for (const cid of obligation.caveat_ids ?? []) if (!localCaveatIds.has(cid)) warnings.push({ recordId: record.record_id, message: `obligation ${obligation.obligation_id} references unknown caveat_id "${cid}"` });
    }
  }
  return warnings;
}

export function isCaveat(v: unknown): v is Caveat {
  return isObject(v) && isNonEmptyString((v as any).caveat_id);
}
