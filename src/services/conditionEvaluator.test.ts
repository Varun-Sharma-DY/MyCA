import { describe, it, expect } from 'vitest';
import { addOffset, evaluate, evaluateCondition, newTrace, resolveDeadline, TRUE, FALSE, UNKNOWN, FactResolver } from './conditionEvaluator';
import { knowledgeEngineService } from './knowledgeEngineService';
import type { RuleRecord } from '../types/knowledgeBase';

const kb = knowledgeEngineService.load();
const gstr3b = kb.recordsById.get('PROC-GST-004')!;
const mgt7 = kb.recordsById.get('PROC-MCA-002')!;

function resolverFrom(facts: Record<string, unknown>): FactResolver {
  return factId => (factId in facts ? { missing: false, value: facts[factId] } : { missing: true });
}

describe('three-valued combinators', () => {
  it('AND: any FALSE wins, else UNKNOWN if any UNKNOWN, else TRUE', () => {
    const ctx = (facts: Record<string, unknown>) => ({ resolve: resolverFrom(facts), trace: newTrace(), kb, record: undefined as RuleRecord | undefined });
    const tree = (vals: unknown[]) => ({ op: 'AND' as const, children: vals.map((v, i) => ({ fact: `F${i}`, op: 'boolean' as const, value: true })) });
    expect(evaluateCondition(tree([true, true]), ctx({ F0: true, F1: true }))).toBe(TRUE);
    expect(evaluateCondition(tree([true, true]), ctx({ F0: true, F1: false }))).toBe(FALSE);
    expect(evaluateCondition(tree([true, true]), ctx({ F0: true }))).toBe(UNKNOWN);
  });

  it('OR: any TRUE wins, else UNKNOWN if any UNKNOWN, else FALSE', () => {
    const ctx = (facts: Record<string, unknown>) => ({ resolve: resolverFrom(facts), trace: newTrace(), kb, record: undefined as RuleRecord | undefined });
    const tree = { op: 'OR' as const, children: [{ fact: 'F0', op: 'boolean' as const, value: true }, { fact: 'F1', op: 'boolean' as const, value: true }] };
    expect(evaluateCondition(tree, ctx({ F0: false, F1: true }))).toBe(TRUE);
    expect(evaluateCondition(tree, ctx({ F0: false, F1: false }))).toBe(FALSE);
    expect(evaluateCondition(tree, ctx({ F0: false }))).toBe(UNKNOWN);
  });

  it('NOT swaps TRUE/FALSE and leaves UNKNOWN as UNKNOWN', () => {
    const ctx = (facts: Record<string, unknown>) => ({ resolve: resolverFrom(facts), trace: newTrace(), kb, record: undefined as RuleRecord | undefined });
    const tree = { op: 'NOT' as const, children: [{ fact: 'F0', op: 'boolean' as const, value: true }] };
    expect(evaluateCondition(tree, ctx({ F0: true }))).toBe(FALSE);
    expect(evaluateCondition(tree, ctx({ F0: false }))).toBe(TRUE);
    expect(evaluateCondition(tree, ctx({}))).toBe(UNKNOWN);
  });

  it('a missing fact is UNKNOWN, never silently FALSE, and is recorded in the trace', () => {
    const trace = newTrace();
    const result = evaluateCondition({ fact: 'FACT-NOT-SUPPLIED', op: 'boolean', value: true }, { resolve: resolverFrom({}), trace, kb, record: undefined });
    expect(result).toBe(UNKNOWN);
    expect(trace.missingFacts.has('FACT-NOT-SUPPLIED')).toBe(true);
  });

  it('an unregistered fact_id is UNKNOWN and recorded separately from a merely-missing one', () => {
    const trace = newTrace();
    const resolve: FactResolver = () => ({ missing: true, unknownFact: true });
    const result = evaluateCondition({ fact: 'FACT-GHOST', op: 'boolean', value: true }, { resolve, trace, kb, record: undefined });
    expect(result).toBe(UNKNOWN);
    expect(trace.unknownFacts.has('FACT-GHOST')).toBe(true);
  });
});

describe('evaluateCondition — the real GSTR-3B rule', () => {
  const rule = gstr3b.rules[0];

  it('fires TRUE for an active, regular, GST-registered business', () => {
    const { result } = evaluate(rule.conditions, resolverFrom({ 'FACT-GST-REG-HELD': true, 'FACT-GST-REG-STATUS': 'active', 'FACT-GST-REG-CATEGORY': 'regular' }), kb, gstr3b);
    expect(result).toBe(TRUE);
  });

  it('is FALSE for a cancelled registration', () => {
    const { result } = evaluate(rule.conditions, resolverFrom({ 'FACT-GST-REG-HELD': true, 'FACT-GST-REG-STATUS': 'cancelled', 'FACT-GST-REG-CATEGORY': 'regular' }), kb, gstr3b);
    expect(result).toBe(FALSE);
  });
});

describe('evaluateCondition — a shared predicate resolved via ref', () => {
  it('PRED-COMPANY matches a private company and rejects a proprietorship', () => {
    const node = { ref: 'PRED-COMPANY' } as const;
    expect(evaluate(node, resolverFrom({ 'FACT-ENTITY-TYPE': 'private_company' }), kb, mgt7).result).toBe(TRUE);
    expect(evaluate(node, resolverFrom({ 'FACT-ENTITY-TYPE': 'proprietorship' }), kb, mgt7).result).toBe(FALSE);
    expect(evaluate(node, resolverFrom({}), kb, mgt7).result).toBe(UNKNOWN);
  });
});

describe('addOffset', () => {
  it('adds days across a month boundary', () => {
    expect(addOffset('2026-09-30', { days: 60 })).toBe('2026-11-29');
  });
  it('clamps month-end arithmetic (31 Mar + 6 months = 30 Sep)', () => {
    expect(addOffset('2026-03-31', { months: 6 })).toBe('2026-09-30');
  });
});

describe('resolveDeadline — real deadlines, never a guessed date', () => {
  it('GSTR-3B monthly: no anchor encoded -> null due_date, with the record\'s own note as the reason, not a guess', () => {
    const obligation = gstr3b.obligations.find(o => o.obligation_id === 'OBL-GST-004')!;
    const resolved = resolveDeadline(obligation.deadline, { resolve: resolverFrom({}), trace: newTrace(), kb, record: gstr3b });
    expect(resolved.due_date).toBeNull();
    // The record itself states a reason (a CBIC extension caveat); that takes precedence
    // over the evaluator's generic fallback message — never a guessed date either way.
    expect(resolved.reason).toBe(obligation.deadline.note);
  });

  it('MGT-7: computes the due date from the AGM-date anchor, matching the source\'s own worked example', () => {
    const obligation = mgt7.obligations.find(o => o.obligation_id === 'OBL-MCA-002')!;
    const ctx = { resolve: resolverFrom({ 'FACT-AGM-DATE': '2026-09-30', 'FACT-ENTITY-TYPE': 'private_company' }), trace: newTrace(), kb, record: mgt7 };
    const resolved = resolveDeadline(obligation.deadline, ctx);
    expect(resolved).toMatchObject({ due_date: '2026-11-29', determinability: 'DETERMINISTIC' });
  });

  it('MGT-7: an OPC hits the unresolved_when guard (no AGM to anchor to) instead of a wrong computed date', () => {
    const obligation = mgt7.obligations.find(o => o.obligation_id === 'OBL-MCA-002')!;
    const ctx = { resolve: resolverFrom({ 'FACT-AGM-DATE': '2026-09-30', 'FACT-ENTITY-TYPE': 'opc' }), trace: newTrace(), kb, record: mgt7 };
    const resolved = resolveDeadline(obligation.deadline, ctx);
    expect(resolved.due_date).toBeNull();
    expect(resolved.determinability).toBe('UNRESOLVED_IN_SOURCE');
    expect(resolved.reason).toMatch(/AGM/);
  });

  it('MGT-7: a missing anchor fact is reported, not silently skipped', () => {
    const obligation = mgt7.obligations.find(o => o.obligation_id === 'OBL-MCA-002')!;
    const trace = newTrace();
    const resolved = resolveDeadline(obligation.deadline, { resolve: resolverFrom({ 'FACT-ENTITY-TYPE': 'private_company' }), trace, kb, record: mgt7 });
    expect(resolved.due_date).toBeNull();
    expect(resolved.determinability).toBe('REQUIRES_EVENT_FACT');
    expect(trace.missingFacts.has('FACT-AGM-DATE')).toBe(true);
  });
});
