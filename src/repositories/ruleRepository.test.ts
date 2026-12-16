import { describe, it, expect } from 'vitest';
import { isParseFailure, ruleRepository } from './ruleRepository';

describe('ruleRepository — file discovery (MyCA_database/business-comply/research/04_rules)', () => {
  it('locates the rule dataset and finds files in more than one domain', () => {
    const { records, shared } = ruleRepository.listRawRuleFiles();
    expect(records.length).toBeGreaterThan(0);
    const domains = new Set(records.map(r => r.relativePath.split('/')[0]));
    expect(domains.has('gst')).toBe(true);
    expect(domains.has('mca')).toBe(true);
    expect(domains.has('llp')).toBe(true);
  });

  it('separates the _shared registries from per-procedure records', () => {
    const { records, shared } = ruleRepository.listRawRuleFiles();
    expect(records.every(r => !r.relativePath.includes('_shared'))).toBe(true);
    const sharedNames = shared.map(s => s.relativePath);
    expect(sharedNames.some(p => p.endsWith('fact_registry.json'))).toBe(true);
    expect(sharedNames.some(p => p.endsWith('evidence_registry.json'))).toBe(true);
    expect(sharedNames.some(p => p.endsWith('predicates.json'))).toBe(true);
  });

  it('finds the GSTR-3B worked example by its real relative path', () => {
    const { records } = ruleRepository.listRawRuleFiles();
    expect(records.some(r => r.relativePath === 'gst/PROC-GST-004.json')).toBe(true);
  });
});

describe('ruleRepository — parsing never throws', () => {
  it('parses well-formed JSON', () => {
    const result = ruleRepository.parseRawJson('test/ok.json', '{"a":1}');
    expect(result).toEqual({ ok: true, data: { a: 1 } });
  });

  it('reports a malformed file instead of throwing', () => {
    const result = ruleRepository.parseRawJson('test/broken.json', '{ "a": 1, ');
    expect(result.ok).toBe(false);
    if (isParseFailure(result)) {
      expect(result.stage).toBe('parse');
      expect(result.errors.length).toBeGreaterThan(0);
    }
  });

  it('reports an empty file instead of throwing', () => {
    const result = ruleRepository.parseRawJson('test/empty.json', '');
    expect(result.ok).toBe(false);
  });
});
