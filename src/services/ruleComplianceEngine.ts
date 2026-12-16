import type { ObligationDefinition, RuleDefinition, RuleRecord } from '../types/knowledgeBase';
import { knowledgeEngineService, KnowledgeBase } from './knowledgeEngineService';
import { evaluateCondition, resolveDeadline, newTrace, FactResolver, TRUE, FALSE } from './conditionEvaluator';

/**
 * The compliance engine: asks knowledgeEngineService for rules (never touches
 * research/04_rules/ itself) and produces exactly the shape
 * MyCA_database/business-comply/data/schemas/engine_output_schema.json defines. A
 * business fact resolver is supplied by the caller (see FactResolver in
 * conditionEvaluator.ts) — this module has no opinion on where facts come from.
 *
 * Structural enforcement of the confidence hard constraint
 * (confidence_and_conflict_schema.json's "hardConstraint" / architecture §6.1):
 * a PROFESSIONAL_REVIEW-confidence rule or obligation can only ever land in
 * `requires_review`; a REQUIRES_VERIFICATION one can land in
 * `applicable_compliances` only carrying a non-null `caveat`. Nothing upstream of
 * this function can accidentally bypass it, because it's the only place the three
 * output buckets are populated.
 */

export type EngineStatus = 'UPCOMING' | 'NOT_APPLICABLE' | 'REQUIRES_REVIEW' | 'UNKNOWN';

export interface ApplicableCompliance {
  obligation_id: string;
  rule_id: string;
  confidence: RuleDefinition['confidence'];
  caveat: string | null;
  next_deadline: string | null;
  status: EngineStatus;
}
export interface NotApplicableItem { obligation_id: string; rule_id: string; reason: string; }
export interface RequiresReviewItem { obligation_id: string; rule_id: string; reason: string; professional_review_required: true; }
export interface MissingInformationItem { field: string; blocks_rules: string[]; }
export interface UpcomingDeadlineItem { obligation_id: string; due_date: string; days_remaining: number; }
export interface OverdueItem { obligation_id: string; due_date: string; days_overdue: number; }
export interface MissingEvidenceItem { evidence_type_id: string; required_by: string[]; }

export interface EngineOutput {
  customer_id: string;
  evaluated_at: string;
  as_of_date: string;
  applicable_compliances: ApplicableCompliance[];
  not_applicable: NotApplicableItem[];
  requires_review: RequiresReviewItem[];
  missing_information: MissingInformationItem[];
  upcoming_deadlines: UpcomingDeadlineItem[];
  overdue_items: OverdueItem[];
  missing_evidence: MissingEvidenceItem[];
}

function firstCaveatText(record: RuleRecord, caveatIds: string[] | undefined): string | null {
  const id = caveatIds?.[0];
  if (!id) return null;
  return record.caveats.find(c => c.caveat_id === id)?.text ?? null;
}

function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((new Date(toIso + 'T00:00:00Z').getTime() - new Date(fromIso + 'T00:00:00Z').getTime()) / 86_400_000);
}

/** Evaluates every loaded rule (or, if `procedureIds` is given, only those procedures) against one fact resolver. */
export function evaluateCompliance(
  customerId: string,
  resolve: FactResolver,
  asOfDate: string,
  opts: { procedureIds?: string[]; kb?: KnowledgeBase } = {}
): EngineOutput {
  const kb = opts.kb ?? knowledgeEngineService.load();
  const records = opts.procedureIds ? opts.procedureIds.map(id => kb.recordsById.get(id)).filter((r): r is RuleRecord => !!r) : kb.records;

  const out: EngineOutput = {
    customer_id: customerId,
    evaluated_at: new Date().toISOString(),
    as_of_date: asOfDate,
    applicable_compliances: [],
    not_applicable: [],
    requires_review: [],
    missing_information: [],
    upcoming_deadlines: [],
    overdue_items: [],
    missing_evidence: []
  };

  const missingByField = new Map<string, Set<string>>();
  const addMissing = (field: string, ruleId: string) => {
    if (!missingByField.has(field)) missingByField.set(field, new Set());
    missingByField.get(field)!.add(ruleId);
  };

  const obligationById = new Map<string, { record: RuleRecord; obligation: ObligationDefinition }>();
  for (const record of records) for (const obligation of record.obligations) obligationById.set(obligation.obligation_id, { record, obligation });

  for (const record of records) {
    for (const rule of record.rules) {
      const trace = newTrace();
      const ctx = { resolve, trace, kb, record };
      const ruleResult = evaluateCondition(rule.conditions, ctx);

      if (rule.professional_review_required || rule.confidence === 'PROFESSIONAL_REVIEW') {
        for (const obligationId of rule.outputs.obligation_ids) {
          out.requires_review.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: rule.confidence_basis, professional_review_required: true });
        }
        continue;
      }

      if (ruleResult !== TRUE) {
        if (ruleResult === FALSE) {
          for (const obligationId of rule.outputs.obligation_ids) {
            out.not_applicable.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: describeFailure(rule, trace) });
          }
        } else {
          for (const f of trace.missingFacts) addMissing(f, rule.rule_id);
        }
        continue;
      }

      // Exceptions can suppress or downgrade an otherwise-TRUE rule.
      let suppressed: { outcome: string; note: string } | null = null;
      for (const exc of rule.exceptions ?? []) {
        if (evaluateCondition(exc.condition, ctx) === TRUE) { suppressed = { outcome: exc.resulting_outcome, note: exc.note }; break; }
      }
      if (suppressed?.outcome === 'not_applicable') {
        for (const obligationId of rule.outputs.obligation_ids) out.not_applicable.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: suppressed!.note });
        continue;
      }
      if (suppressed?.outcome === 'requires_review') {
        for (const obligationId of rule.outputs.obligation_ids) out.requires_review.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: suppressed!.note, professional_review_required: true });
        continue;
      }

      if (rule.confidence === 'REQUIRES_VERIFICATION') {
        const caveat = firstCaveatText(record, rule.caveat_ids);
        if (!caveat) {
          // Hard constraint: never emit a bare REQUIRES_VERIFICATION fact.
          for (const obligationId of rule.outputs.obligation_ids) out.requires_review.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: 'REQUIRES_VERIFICATION with no caveat on file', professional_review_required: true });
          continue;
        }
      }

      for (const obligationId of rule.outputs.obligation_ids) {
        const found = obligationById.get(obligationId);
        if (!found) { out.requires_review.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: 'obligation not found in the loaded dataset', professional_review_required: true }); continue; }
        const { obligation } = found;

        if (obligation.trigger) {
          const triggerResult = evaluateCondition(obligation.trigger, ctx);
          if (triggerResult === FALSE) { out.not_applicable.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: 'obligation trigger did not match' }); continue; }
          if (triggerResult !== TRUE) { for (const f of trace.missingFacts) addMissing(f, rule.rule_id); continue; }
        }

        if (obligation.professional_review_required || obligation.confidence === 'PROFESSIONAL_REVIEW') {
          out.requires_review.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: obligation.confidence_basis, professional_review_required: true });
          continue;
        }

        let caveatText: string | null = null;
        if (obligation.confidence === 'REQUIRES_VERIFICATION') {
          caveatText = firstCaveatText(record, obligation.caveat_ids);
          if (!caveatText) {
            out.requires_review.push({ obligation_id: obligationId, rule_id: rule.rule_id, reason: 'REQUIRES_VERIFICATION with no caveat on file', professional_review_required: true });
            continue;
          }
        }

        const deadline = resolveDeadline(obligation.deadline, ctx);
        let status: EngineStatus = 'UPCOMING';
        if (deadline.due_date) {
          const days = daysBetween(asOfDate, deadline.due_date);
          if (days < 0) { out.overdue_items.push({ obligation_id: obligationId, due_date: deadline.due_date, days_overdue: -days }); status = 'UPCOMING'; }
          else out.upcoming_deadlines.push({ obligation_id: obligationId, due_date: deadline.due_date, days_remaining: days });
        } else {
          status = 'UNKNOWN';
        }

        out.applicable_compliances.push({
          obligation_id: obligationId,
          rule_id: rule.rule_id,
          confidence: obligation.confidence,
          caveat: caveatText,
          next_deadline: deadline.due_date,
          status
        });

        for (const evidenceId of obligation.required_evidence ?? []) {
          out.missing_evidence.push({ evidence_type_id: evidenceId, required_by: [obligationId] });
        }
      }
    }
  }

  out.missing_information = Array.from(missingByField.entries()).map(([field, ruleIds]) => ({ field, blocks_rules: Array.from(ruleIds) }));
  return out;
}

function describeFailure(rule: RuleDefinition, trace: ReturnType<typeof newTrace>): string {
  if (trace.notes.length) return trace.notes[0];
  return `${rule.title}: conditions evaluated false`;
}
