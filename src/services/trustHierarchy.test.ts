import { describe, it, expect } from 'vitest';
import { SOURCE_TIERS, compareSources, rankDiscrepancyValues, tierOfDiscrepancyValue, tierOfProvenanced } from './trustHierarchy';
import { SAMPLE_DISCREPANCIES } from '../api/mockData/sampleDiscrepancies';

describe('source hierarchy', () => {
  it('orders the five tiers exactly as specified', () => {
    expect(SOURCE_TIERS.map(t => t.tier)).toEqual(['OFFICIAL', 'ACCOUNTING', 'UPLOADED_RECORD', 'USER_ENTERED', 'AI_INTERPRETATION']);
    expect(SOURCE_TIERS.map(t => t.rank)).toEqual([1, 2, 3, 4, 5]);
  });

  it('classifies provenance sources', () => {
    expect(tierOfProvenanced({ source: 'INFERRED' })).toBe('AI_INTERPRETATION');
    expect(tierOfProvenanced({ source: 'USER_SUPPLIED' })).toBe('USER_ENTERED');
    expect(tierOfProvenanced({ source: 'EXTRACTED_FROM_RECORD', reference: { recordId: 'r' } })).toBe('UPLOADED_RECORD');
    expect(tierOfProvenanced({ source: 'EXTRACTED_FROM_RECORD', reference: { sourceSystem: 'Zoho Books' } })).toBe('ACCOUNTING');
    expect(tierOfProvenanced({ source: 'MYCA_HAS', reference: { locator: 'Business Profile' } })).toBe('USER_ENTERED');
    expect(tierOfProvenanced({ source: 'MYCA_HAS', reference: { sourceSystem: 'GST Portal' } })).toBe('OFFICIAL');
  });

  it('classifies reconciliation values by source type and system', () => {
    expect(tierOfDiscrepancyValue({ sourceType: 'GOVERNMENT_NOTICE' })).toBe('OFFICIAL');
    expect(tierOfDiscrepancyValue({ sourceType: 'GST', reference: { sourceSystem: 'GST Portal' } })).toBe('OFFICIAL');
    expect(tierOfDiscrepancyValue({ sourceType: 'ACCOUNTING_SOFTWARE' })).toBe('ACCOUNTING');
    expect(tierOfDiscrepancyValue({ sourceType: 'BANK', reference: { recordId: 'r' } })).toBe('UPLOADED_RECORD');
    expect(tierOfDiscrepancyValue({ sourceType: 'USER_ENTERED' })).toBe('USER_ENTERED');
  });

  it('ranks the notice discrepancy official → accounting → uploaded without dropping any value', () => {
    const d = SAMPLE_DISCREPANCIES.find(x => x.id === 'disc_notice_itc_difference')!;
    const ranked = rankDiscrepancyValues(d.values);
    expect(ranked.map(v => v.tier)).toEqual(['OFFICIAL', 'ACCOUNTING', 'UPLOADED_RECORD']);
    expect(ranked).toHaveLength(d.values.length);
  });

  it('shows a conflict rather than choosing: every value stays, the higher authority is only pointed at', () => {
    const c = compareSources([
      { tier: 'USER_ENTERED', sourceLabel: 'Business Profile', value: '₹50,00,000' },
      { tier: 'ACCOUNTING', sourceLabel: 'Tally', value: '₹62,40,000' }
    ]);
    expect(c.hasConflict).toBe(true);
    expect(c.ranked).toHaveLength(2);
    expect(c.higherAuthority?.sourceLabel).toBe('Tally');
    expect(c.note).toMatch(/not chosen/i);
  });

  it('reports agreement when values match', () => {
    const c = compareSources([
      { tier: 'UPLOADED_RECORD', sourceLabel: 'Register', value: '42' },
      { tier: 'OFFICIAL', sourceLabel: 'GSTR-1', value: ' 42 ' }
    ]);
    expect(c.hasConflict).toBe(false);
  });
});
