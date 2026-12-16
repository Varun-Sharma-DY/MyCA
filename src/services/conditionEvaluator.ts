import type { ConditionLeaf, ConditionNode, ConditionOperator, DateDeadline } from '../types/knowledgeBase';
import { isConditionBranch, isConditionCountLeaf, isConditionPredicateRef } from '../types/knowledgeBase';
import type { KnowledgeBase } from './knowledgeEngineService';
import { resolvePredicate } from './knowledgeEngineService';
import type { RuleRecord } from '../types/knowledgeBase';

/**
 * Interprets the condition-tree data the rule dataset already carries — it contains no
 * per-rule branching of its own ("if GST_RULE_X then...") and never will, because a new
 * rule only ever adds more data for this same evaluator to read, never a code change.
 *
 * Three-valued (Kleene) logic, deliberately: a fact the caller did not supply must
 * surface as UNKNOWN (→ missing_information in the engine output), never silently as
 * FALSE. This is a direct TypeScript port of the reference evaluator already proven
 * against the real dataset at
 * MyCA_database/business-comply/tools/rules/lib.js (evalCondition/compare) — that file
 * is a research-side regression harness, not application code, so the logic is
 * reproduced here rather than imported across the app/research boundary.
 *
 * Deliberately out of scope this phase (both here and in the research repo's own
 * harness are honest about the same gaps): `count` conditions (aggregate-over-a-person-
 * collection) resolve to UNKNOWN rather than being evaluated, and the date engine only
 * computes an anchor+offset deadline — a deadline with no anchor and no matching
 * resolution_case returns null with a reason, never a guessed date.
 */

export type TriState = 'TRUE' | 'FALSE' | 'UNKNOWN';
export const TRUE: TriState = 'TRUE';
export const FALSE: TriState = 'FALSE';
export const UNKNOWN: TriState = 'UNKNOWN';

export interface FactResolution {
  missing: boolean;
  value?: unknown;
  /** The fact_id itself isn't registered at all — a dataset problem, not an unanswered question. */
  unknownFact?: boolean;
}

export type FactResolver = (factId: string) => FactResolution;

export interface EvalTrace {
  missingFacts: Set<string>;
  unknownFacts: Set<string>;
  notes: string[];
}

export function newTrace(): EvalTrace {
  return { missingFacts: new Set(), unknownFacts: new Set(), notes: [] };
}

const not3 = (v: TriState): TriState => (v === TRUE ? FALSE : v === FALSE ? TRUE : UNKNOWN);
const and3 = (vs: TriState[]): TriState => (vs.includes(FALSE) ? FALSE : vs.includes(UNKNOWN) ? UNKNOWN : TRUE);
const or3 = (vs: TriState[]): TriState => (vs.includes(TRUE) ? TRUE : vs.includes(UNKNOWN) ? UNKNOWN : FALSE);

function compare(a: unknown, op: ConditionOperator, b: unknown): boolean {
  switch (op) {
    case 'equals': case 'date_equals': return a === b;
    case 'not_equals': return a !== b;
    case 'greater_than': return (a as number) > (b as number);
    case 'greater_than_or_equal': return (a as number) >= (b as number);
    case 'less_than': return (a as number) < (b as number);
    case 'less_than_or_equal': return (a as number) <= (b as number);
    case 'between': case 'date_between': { const [lo, hi] = b as [number, number]; return (a as number) >= lo && (a as number) <= hi; }
    case 'in': return Array.isArray(b) && b.includes(a);
    case 'not_in': return Array.isArray(b) && !b.includes(a);
    case 'boolean': return Boolean(a) === Boolean(b);
    case 'date_before': return (a as string) < (b as string);
    case 'date_after': return (a as string) > (b as string);
    case 'date_on_or_before': return (a as string) <= (b as string);
    case 'date_on_or_after': return (a as string) >= (b as string);
    default: return false;
  }
}

function resolveLeafValue(leaf: ConditionLeaf, resolve: FactResolver, trace: EvalTrace): { missing: boolean; value?: unknown } {
  const v = leaf.value;
  if (v && typeof v === 'object' && !Array.isArray(v) && 'fact' in v) {
    const r = resolve(v.fact);
    if (r.unknownFact) { trace.unknownFacts.add(v.fact); return { missing: true }; }
    if (r.missing) { trace.missingFacts.add(v.fact); return { missing: true }; }
    return { missing: false, value: v.offset ? addOffset(r.value as string, v.offset) : r.value };
  }
  return { missing: false, value: v };
}

interface EvalContext {
  resolve: FactResolver;
  trace: EvalTrace;
  kb: KnowledgeBase;
  record: RuleRecord | undefined;
}

export function evaluateCondition(node: ConditionNode, ctx: EvalContext): TriState {
  if (isConditionBranch(node)) {
    const results = node.children.map(c => evaluateCondition(c, ctx));
    if (node.op === 'AND') return and3(results);
    if (node.op === 'OR') return or3(results);
    return not3(results[0]);
  }

  if (isConditionPredicateRef(node)) {
    const pred = resolvePredicate(ctx.kb, ctx.record, node.ref);
    if (!pred) { ctx.trace.notes.push(`unknown predicate ${node.ref}`); return UNKNOWN; }
    if (pred.valid_when && evaluateCondition(pred.valid_when, ctx) !== TRUE) {
      ctx.trace.notes.push(`${node.ref}: outside its encoded validity window -> UNKNOWN`);
      return UNKNOWN;
    }
    return evaluateCondition(pred.condition, ctx);
  }

  if (isConditionCountLeaf(node)) {
    ctx.trace.notes.push('count conditions are not evaluated this phase -> UNKNOWN');
    return UNKNOWN;
  }

  const r = ctx.resolve(node.fact);
  if (r.unknownFact) { ctx.trace.unknownFacts.add(node.fact); return UNKNOWN; }
  if (node.op === 'is_set') return compare(!r.missing, 'boolean', node.value) ? TRUE : FALSE;
  if (r.missing) { ctx.trace.missingFacts.add(node.fact); return UNKNOWN; }

  const rv = resolveLeafValue(node, ctx.resolve, ctx.trace);
  if (rv.missing) return UNKNOWN;
  return compare(r.value, node.op, rv.value) ? TRUE : FALSE;
}

export function evaluate(node: ConditionNode, resolve: FactResolver, kb: KnowledgeBase, record: RuleRecord | undefined, trace: EvalTrace = newTrace()): { result: TriState; trace: EvalTrace } {
  return { result: evaluateCondition(node, { resolve, trace, kb, record }), trace };
}

/* -------------------------------------------------------------- date engine */

function addMonthsClamped(iso: string, months: number): string {
  const d = new Date(iso + 'T00:00:00Z');
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d.toISOString().slice(0, 10);
}

export function addOffset(iso: string, off?: { years?: number; months?: number; days?: number } | null): string {
  if (!iso) return iso;
  let out = iso;
  if (off?.years) out = addMonthsClamped(out, off.years * 12);
  if (off?.months) out = addMonthsClamped(out, off.months);
  if (off?.days) {
    const d = new Date(out + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + off.days);
    out = d.toISOString().slice(0, 10);
  }
  return out;
}

export interface ResolvedDeadline {
  due_date: string | null;
  determinability: DateDeadline['determinability'] | 'UNRESOLVED_IN_SOURCE';
  reason: string | null;
}

/**
 * Resolves one deadline. Honest by construction: with no matching resolution_case and no
 * anchor fact supplied, the result is `due_date: null` with a reason — never a guessed date.
 * Period-based deadlines (QUARTER_END's state-group split, etc.) are not modelled — the
 * same limitation the research repository's own reference harness documents.
 */
export function resolveDeadline(dl: DateDeadline, ctx: EvalContext): ResolvedDeadline {
  for (const uw of dl.unresolved_when ?? []) {
    if (evaluateCondition(uw.when, ctx) === TRUE) {
      return { due_date: null, determinability: 'UNRESOLVED_IN_SOURCE', reason: uw.reason };
    }
  }
  for (const rc of dl.resolution_cases ?? []) {
    if (evaluateCondition(rc.when, ctx) === TRUE) {
      return { due_date: rc.due_date, determinability: 'DETERMINISTIC', reason: rc.note ?? null };
    }
  }
  if (dl.determinability === 'UNRESOLVED_IN_SOURCE') return { due_date: null, determinability: dl.determinability, reason: dl.note ?? 'not stated in source' };
  if (dl.determinability === 'PROFESSIONAL_REVIEW') return { due_date: null, determinability: dl.determinability, reason: dl.note ?? 'requires professional determination' };
  if (!dl.anchor) return { due_date: null, determinability: dl.determinability, reason: dl.note ?? 'no anchor encoded (period-based deadline, not modelled this phase)' };

  const anchor = ctx.resolve(dl.anchor);
  if (anchor.missing) { ctx.trace.missingFacts.add(dl.anchor); return { due_date: null, determinability: 'REQUIRES_EVENT_FACT', reason: `anchor fact ${dl.anchor} not supplied` }; }
  return { due_date: addOffset(anchor.value as string, dl.offset), determinability: 'DETERMINISTIC', reason: null };
}
