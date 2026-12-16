import { describe, it, expect } from 'vitest';
import { knowledgeEngineService } from './knowledgeEngineService';
import { ruleRepository } from '../repositories/ruleRepository';

describe('knowledgeEngineService.load — end-to-end against the real MyCA_database', () => {
  it('starts successfully and loads every currently-valid record with zero invalid files', () => {
    const kb = knowledgeEngineService.load();
    expect(kb.loadReport.loadedRecords).toBeGreaterThan(0);
    expect(kb.loadReport.invalidFiles).toEqual([]);
  });

  it('loads exactly the procedures physically present on disk — nothing is hardcoded to a fixed list', () => {
    const { records: rawFiles } = ruleRepository.listRawRuleFiles();
    const kb = knowledgeEngineService.load();
    // The count is read from the filesystem at test time, not asserted against a number
    // typed into this test — this is the "adding a rule file needs no code change" proof.
    expect(kb.records.length).toBe(rawFiles.length);
    expect(kb.recordsById.size).toBe(rawFiles.length);
  });

  it('exposes the GSTR-3B worked example with correct summary metadata', () => {
    const summary = knowledgeEngineService.listRuleRecords().find(r => r.procedureId === 'PROC-GST-004');
    expect(summary).toBeDefined();
    expect(summary?.domain).toBe('gst');
    expect(summary?.ruleCount).toBe(1);
    expect(summary?.obligationCount).toBe(2);
    expect(summary?.confidence).toBe('SECONDARY_SUPPORTED');
  });

  it('getRuleRecord returns the full record for a known procedure and undefined for an unknown one', () => {
    expect(knowledgeEngineService.getRuleRecord('PROC-GST-004')?.record_id).toBe('PROC-GST-004');
    expect(knowledgeEngineService.getRuleRecord('PROC-DOES-NOT-EXIST')).toBeUndefined();
  });

  it('listRules / listObligations flatten every loaded record generically', () => {
    const rules = knowledgeEngineService.listRules();
    const obligations = knowledgeEngineService.listObligations();
    expect(rules.some(r => r.rule.rule_id === 'RULE-GST-004-01')).toBe(true);
    expect(obligations.some(o => o.obligation.obligation_id === 'OBL-GST-004')).toBe(true);
    // From a second, independently-converted domain — proves the same generic path, not a GST-only shortcut.
    expect(obligations.some(o => o.obligation.obligation_id === 'OBL-LLP-001-FORM8')).toBe(true);
  });

  it('returns rule metadata / provenance for a real numeric figure', () => {
    const prov = knowledgeEngineService.getProvenance('PROC-GST-004', 'NP-GST-004-05');
    expect(prov).toMatchObject({ value: 50, unit: 'per_day_INR', literal: '₹50/day', file: 'research/02_procedures/gst/GSTR-3B.md' });
  });

  it('resolves a fact registry entry', () => {
    const fact = knowledgeEngineService.getFact('FACT-GST-REG-HELD');
    expect(fact).toMatchObject({ scope: 'entity', path: 'registrations[type=gst].held', data_type: 'boolean' });
  });

  it('resolves an evidence registry entry', () => {
    const evidence = knowledgeEngineService.getEvidenceType('EVID-GSTR3B-ARN');
    expect(evidence?.title).toBe('GSTR-3B ARN');
  });

  it('resolves a shared predicate even when queried through a record that does not define it locally', () => {
    // PRED-COMPANY is defined once in _shared/predicates.json and used by MCA-002/003/etc.
    const pred = knowledgeEngineService.getPredicate('PROC-MCA-002', 'PRED-COMPANY');
    expect(pred?.predicate_id).toBe('PRED-COMPANY');
  });

  it('never crashes and always reports the load timestamp', () => {
    const report = knowledgeEngineService.getLoadReport();
    expect(report.rootPath).toContain('04_rules');
    expect(new Date(report.loadedAt).toString()).not.toBe('Invalid Date');
  });
});
