import { describe, it, expect } from 'vitest';
import { evaluateCompliance } from './ruleComplianceEngine';
import { knowledgeEngineService } from './knowledgeEngineService';
import type { FactResolver } from './conditionEvaluator';

const kb = knowledgeEngineService.load();

function resolverFrom(facts: Record<string, unknown>): FactResolver {
  return factId => (factId in facts ? { missing: false, value: facts[factId] } : { missing: true });
}

describe('evaluateCompliance — GSTR-3B against a real, active monthly filer', () => {
  const resolve = resolverFrom({
    'FACT-GST-REG-HELD': true,
    'FACT-GST-REG-STATUS': 'active',
    'FACT-GST-REG-CATEGORY': 'regular',
    'FACT-GST-FILING-FREQUENCY': 'monthly'
  });
  const out = evaluateCompliance('cust-1', resolve, '2026-05-01', { procedureIds: ['PROC-GST-004'], kb });

  it('the monthly obligation becomes applicable, carrying its real confidence tier', () => {
    expect(out.applicable_compliances).toEqual([
      { obligation_id: 'OBL-GST-004', rule_id: 'RULE-GST-004-01', confidence: 'SECONDARY_SUPPORTED', caveat: null, next_deadline: null, status: 'UNKNOWN' }
    ]);
  });

  it('the QRMP sibling obligation does not fire for a monthly filer', () => {
    expect(out.applicable_compliances.some(c => c.obligation_id === 'OBL-GST-004-QRMP')).toBe(false);
    expect(out.not_applicable.some(c => c.obligation_id === 'OBL-GST-004-QRMP')).toBe(true);
  });

  it('lists the real required evidence for the fired obligation', () => {
    expect(out.missing_evidence.some(e => e.evidence_type_id === 'EVID-SALES-PURCHASE-REGISTERS' && e.required_by.includes('OBL-GST-004'))).toBe(true);
  });
});

describe('evaluateCompliance — a REQUIRES_VERIFICATION obligation carries its caveat, never a bare fact', () => {
  const resolve = resolverFrom({
    'FACT-GST-REG-HELD': true, 'FACT-GST-REG-STATUS': 'active', 'FACT-GST-REG-CATEGORY': 'regular', 'FACT-GST-FILING-FREQUENCY': 'qrmp'
  });
  const out = evaluateCompliance('cust-1', resolve, '2026-05-01', { procedureIds: ['PROC-GST-004'], kb });

  it('OBL-GST-004-QRMP appears in applicable_compliances only with its real caveat text attached', () => {
    const item = out.applicable_compliances.find(c => c.obligation_id === 'OBL-GST-004-QRMP');
    expect(item).toBeDefined();
    expect(item?.confidence).toBe('REQUIRES_VERIFICATION');
    expect(item?.caveat).toMatch(/QRMP eligibility threshold/);
  });
});

describe('evaluateCompliance — composition dealers do not owe GSTR-3B', () => {
  it('a composition-scheme registration lands in not_applicable, not applicable_compliances', () => {
    const resolve = resolverFrom({ 'FACT-GST-REG-HELD': true, 'FACT-GST-REG-STATUS': 'active', 'FACT-GST-REG-CATEGORY': 'composition', 'FACT-GST-FILING-FREQUENCY': 'monthly' });
    const out = evaluateCompliance('cust-1', resolve, '2026-05-01', { procedureIds: ['PROC-GST-004'], kb });
    expect(out.applicable_compliances).toEqual([]);
    expect(out.not_applicable.length).toBeGreaterThan(0);
  });
});

describe('evaluateCompliance — missing facts surface as missing_information, never a silent guess', () => {
  it('an empty profile blocks the rule and names the fields it needs, without crashing', () => {
    const out = evaluateCompliance('cust-1', resolverFrom({}), '2026-05-01', { procedureIds: ['PROC-GST-004'], kb });
    expect(out.applicable_compliances).toEqual([]);
    expect(out.not_applicable).toEqual([]);
    expect(out.missing_information.length).toBeGreaterThan(0);
    const fields = out.missing_information.map(m => m.field);
    expect(fields).toContain('FACT-GST-REG-HELD');
  });
});

describe('evaluateCompliance — the confidence hard constraint (PROFESSIONAL_REVIEW never a bare fact)', () => {
  it('OBL-MCA-003-ELIGIBILITY-REVIEW lands only in requires_review, even though the rule that outputs it fires TRUE', () => {
    const resolve = resolverFrom({ 'FACT-ENTITY-TYPE': 'private_company' });
    const out = evaluateCompliance('cust-1', resolve, '2026-05-01', { procedureIds: ['PROC-MCA-003'], kb });
    expect(out.applicable_compliances.some(c => c.obligation_id === 'OBL-MCA-003-ELIGIBILITY-REVIEW')).toBe(false);
    const review = out.requires_review.find(r => r.obligation_id === 'OBL-MCA-003-ELIGIBILITY-REVIEW');
    expect(review?.professional_review_required).toBe(true);
  });
});

describe('evaluateCompliance — a rule-record loaded from a second, independently-converted domain works through the identical path', () => {
  it('the LLP Form 8 obligation is reachable with no procedure-specific code in the engine', () => {
    const llp = kb.recordsById.get('PROC-LLP-001')!;
    const factIds = new Set(llp.rules.flatMap(r => r.inputs));
    // Supply every input fact as a generically-true/likely value so at least one rule can fire;
    // this proves genericity, not a specific legal outcome.
    const facts: Record<string, unknown> = {};
    for (const id of factIds) {
      const fact = kb.factsById.get(id);
      facts[id] = fact?.data_type === 'boolean' ? true : fact?.allowed_values?.[0] ?? 100;
    }
    const out = evaluateCompliance('cust-1', resolverFrom(facts), '2026-05-01', { procedureIds: ['PROC-LLP-001'], kb });
    const touched = out.applicable_compliances.length + out.not_applicable.length + out.requires_review.length + out.missing_information.length;
    expect(touched).toBeGreaterThan(0);
  });
});
