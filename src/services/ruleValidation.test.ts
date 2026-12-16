import { describe, it, expect } from 'vitest';
import { ruleRepository } from '../repositories/ruleRepository';
import { checkReferentialIntegrity, collectConditionRefs, validateRuleRecord } from './ruleValidation';
import { knowledgeEngineService } from './knowledgeEngineService';
import { isRuleFileInvalid, isRuleFileLoaded } from '../types/knowledgeBase';
import type { ConditionNode, RuleRecord } from '../types/knowledgeBase';

function loadRealRecord(relativePath: string): unknown {
  const { records } = ruleRepository.listRawRuleFiles();
  const file = records.find(r => r.relativePath === relativePath);
  if (!file) throw new Error(`fixture not found: ${relativePath}`);
  return JSON.parse(file.raw);
}

describe('validateRuleRecord — real dataset', () => {
  it('accepts the real, currently-committed GSTR-3B record', () => {
    const result = validateRuleRecord('gst/PROC-GST-004.json', loadRealRecord('gst/PROC-GST-004.json'));
    expect(result.ok).toBe(true);
    if (isRuleFileLoaded(result)) {
      expect(result.record.record_id).toBe('PROC-GST-004');
      expect(result.record.rules).toHaveLength(1);
      expect(result.record.obligations).toHaveLength(2);
    }
  });

  it('accepts every record currently committed to the dataset', () => {
    const { records } = ruleRepository.listRawRuleFiles();
    for (const file of records) {
      const result = validateRuleRecord(file.relativePath, JSON.parse(file.raw));
      expect(result.ok, `${file.relativePath}: ${isRuleFileInvalid(result) ? result.errors.join('; ') : ''}`).toBe(true);
    }
  });
});

describe('validateRuleRecord — malformed input never throws and is reported', () => {
  it('rejects a non-object', () => {
    const result = validateRuleRecord('test/x.json', 'not an object');
    expect(result.ok).toBe(false);
  });

  it('rejects a record missing required top-level arrays', () => {
    const result = validateRuleRecord('test/x.json', { schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-X-001' } });
    expect(result.ok).toBe(false);
    if (isRuleFileInvalid(result)) expect(result.errors.some(e => e.includes('rules'))).toBe(true);
  });

  it('rejects a record whose record_id does not match procedure.procedure_id', () => {
    const result = validateRuleRecord('test/x.json', {
      schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-Y-002' },
      facts_used: [], rules: [], obligations: [], numeric_provenance: [], caveats: [], not_converted: []
    });
    expect(result.ok).toBe(false);
    if (isRuleFileInvalid(result)) expect(result.errors.join(' ')).toMatch(/procedure_id must equal record_id/);
  });

  const baseRule = {
    rule_id: 'RULE-X-001-01', procedure_id: 'PROC-X-001', rule_version: '1.0.0', title: 'Test rule',
    priority: 1, conditions: { fact: 'FACT-X', op: 'boolean', value: true }, inputs: ['FACT-X'],
    outputs: { obligation_ids: ['OBL-X-001'] }, requires_verification: false,
    src: { file: 'f.md', section: 's' }
  };

  it('never invents a confidence tier outside the defined five', () => {
    const result = validateRuleRecord('test/x.json', {
      schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-X-001' },
      facts_used: [], obligations: [], numeric_provenance: [], caveats: [], not_converted: [],
      rules: [{ ...baseRule, confidence: 'MOSTLY_SURE', professional_review_required: false }]
    });
    expect(result.ok).toBe(false);
    if (isRuleFileInvalid(result)) expect(result.errors.join(' ')).toMatch(/not one of the defined tiers/);
  });

  it('enforces PROFESSIONAL_REVIEW implies professional_review_required', () => {
    const result = validateRuleRecord('test/x.json', {
      schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-X-001' },
      facts_used: [], obligations: [], numeric_provenance: [], caveats: [], not_converted: [],
      rules: [{ ...baseRule, confidence: 'PROFESSIONAL_REVIEW', professional_review_required: false }]
    });
    expect(result.ok).toBe(false);
    if (isRuleFileInvalid(result)) expect(result.errors.join(' ')).toMatch(/PROFESSIONAL_REVIEW requires professional_review_required/);
  });

  it('enforces REQUIRES_VERIFICATION implies a caveat or a conflict reference', () => {
    const result = validateRuleRecord('test/x.json', {
      schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-X-001' },
      facts_used: [], obligations: [], numeric_provenance: [], caveats: [], not_converted: [],
      rules: [{ ...baseRule, confidence: 'REQUIRES_VERIFICATION', professional_review_required: false, caveat_ids: [], conflict_refs: [] }]
    });
    expect(result.ok).toBe(false);
    if (isRuleFileInvalid(result)) expect(result.errors.join(' ')).toMatch(/REQUIRES_VERIFICATION requires at least one caveat_id or conflict_ref/);

    const withCaveat = validateRuleRecord('test/x.json', {
      schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-X-001' },
      facts_used: [], obligations: [], numeric_provenance: [], caveats: [], not_converted: [],
      rules: [{ ...baseRule, confidence: 'REQUIRES_VERIFICATION', professional_review_required: false, caveat_ids: ['CAV-X-001-01'], conflict_refs: [] }]
    });
    expect(withCaveat.ok).toBe(true);
  });

  it('rejects VERIFIED_PRIMARY, which this research protocol never assigns', () => {
    const result = validateRuleRecord('test/x.json', {
      schema_version: '1.1.0', record_id: 'PROC-X-001', procedure: { procedure_id: 'PROC-X-001' },
      facts_used: [], obligations: [], numeric_provenance: [], caveats: [], not_converted: [],
      rules: [{ ...baseRule, confidence: 'VERIFIED_PRIMARY', professional_review_required: false }]
    });
    expect(result.ok).toBe(false);
  });

  it('does not throw on deeply malformed input', () => {
    expect(() => validateRuleRecord('test/x.json', null)).not.toThrow();
    expect(() => validateRuleRecord('test/x.json', [1, 2, 3])).not.toThrow();
    expect(() => validateRuleRecord('test/x.json', { rules: 'not-an-array' })).not.toThrow();
  });
});

describe('collectConditionRefs', () => {
  it('walks AND/OR/NOT branches, predicate refs and count leaves', () => {
    const tree: ConditionNode = {
      op: 'AND',
      children: [
        { fact: 'FACT-A', op: 'boolean', value: true },
        { op: 'OR', children: [{ ref: 'PRED-B' }, { fact: 'FACT-C', op: 'equals', value: { fact: 'FACT-D' } }] },
        { op: 'NOT', children: [{ count: { collection_fact: 'FACT-PERSONS', where: { fact: 'FACT-E', op: 'boolean', value: true } }, op: 'greater_than', value: 0 }] }
      ]
    };
    const { facts, predicates } = collectConditionRefs(tree);
    expect([...facts].sort()).toEqual(['FACT-A', 'FACT-C', 'FACT-D', 'FACT-E', 'FACT-PERSONS']);
    expect([...predicates]).toEqual(['PRED-B']);
  });
});

describe('checkReferentialIntegrity — real dataset', () => {
  it('runs across the whole loaded knowledge base without throwing', () => {
    const kb = knowledgeEngineService.load();
    const warnings = checkReferentialIntegrity(kb.records, { facts: kb.facts, evidence: kb.evidence, predicates: kb.sharedPredicates });
    expect(Array.isArray(warnings)).toBe(true);
  });

  it('flags a rule that references a fact_id outside the registry', () => {
    const fakeRecord = {
      record_id: 'PROC-X-001',
      rules: [{ rule_id: 'RULE-X-001-01', conditions: { fact: 'FACT-DOES-NOT-EXIST', op: 'boolean', value: true }, outputs: { obligation_ids: [] }, exceptions: [] }],
      obligations: [],
      caveats: []
    } as unknown as RuleRecord;
    const warnings = checkReferentialIntegrity([fakeRecord], { facts: [], evidence: [], predicates: [] });
    expect(warnings.some(w => w.message.includes('FACT-DOES-NOT-EXIST'))).toBe(true);
  });
});
