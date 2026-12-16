import { describe, it, expect } from 'vitest';
import { getDataGaps, getComplianceHealthFacts, isActionableStatus } from './complianceEngine';
import { Business } from '../types/business';
import { ComplianceItem } from '../types/compliance';
import { DataGap } from '../types/completeness';

const business = (overrides: Partial<Business> = {}): Business => ({
  id: 'biz_1',
  legalName: 'Test Pvt Ltd',
  tradeName: 'Test',
  entityType: 'PRIVATE_LIMITED',
  incorporationDate: '2020-01-01',
  registrations: {
    pan: 'AAACT1234A',
    cin: 'U12345MH2020PTC123456',
    gstin: '27AAACT1234A1Z5',
    tan: 'PNET12345A',
    epfoCode: 'MH/PUN/001',
    esicCode: '3100012345',
    professionalTaxNo: '27123456789P'
  },
  operations: {
    state: 'Maharashtra',
    operatingCities: ['Pune'],
    registeredAddress: '123 Industrial Estate, Pune',
    industry: 'Manufacturing',
    natureOfBusiness: 'MANUFACTURING',
    productsServices: ['Widgets'],
    hasExportActivity: false,
    hasImportActivity: false
  },
  financialProfile: {
    turnoverRange: '1_5CR_TO_5CR',
    approxAnnualTurnoverInr: 30000000,
    employeeCount: 25,
    monthlyPayrollInr: 1000000,
    financialYear: '2024-2025',
    accountingSoftware: 'TALLY'
  },
  profileCompletionPercentage: 100,
  missingRecommendations: [],
  members: [],
  complianceHealthScore: 90,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
  ...overrides
});

describe('getDataGaps', () => {
  it('reports no gaps for a fully-registered business with 25 employees', () => {
    expect(getDataGaps(business())).toEqual([]);
  });

  it('flags missing TAN and GSTIN as applicability-blocking', () => {
    const gaps = getDataGaps(business({ registrations: { pan: 'AAACT1234A' } }));
    const keys = gaps.map(g => g.fieldKey);
    expect(keys).toContain('registrations.tan');
    expect(keys).toContain('registrations.gstin');
    expect(gaps.find(g => g.fieldKey === 'registrations.tan')?.impact).toBe('BLOCKS_APPLICABILITY');
    expect(gaps.find(g => g.fieldKey === 'registrations.tan')?.affectedCategories).toEqual(['INCOME_TAX']);
  });

  it('only flags EPFO for 20+ employees and ESIC for 10+ employees', () => {
    const under10 = business({
      registrations: { pan: 'AAACT1234A', cin: 'U12345MH2020PTC123456', gstin: '27AAACT1234A1Z5', tan: 'PNET12345A', professionalTaxNo: '27123456789P' },
      financialProfile: { ...business().financialProfile, employeeCount: 5 }
    });
    expect(getDataGaps(under10).some(g => g.fieldKey === 'registrations.epfoCode')).toBe(false);
    expect(getDataGaps(under10).some(g => g.fieldKey === 'registrations.esicCode')).toBe(false);

    const between = business({
      registrations: { pan: 'AAACT1234A', cin: 'U12345MH2020PTC123456', gstin: '27AAACT1234A1Z5', tan: 'PNET12345A', professionalTaxNo: '27123456789P' },
      financialProfile: { ...business().financialProfile, employeeCount: 14 }
    });
    const betweenGaps = getDataGaps(between).map(g => g.fieldKey);
    expect(betweenGaps).toContain('registrations.esicCode');
    expect(betweenGaps).not.toContain('registrations.epfoCode');

    const over20 = business({
      registrations: { pan: 'AAACT1234A', cin: 'U12345MH2020PTC123456', gstin: '27AAACT1234A1Z5', tan: 'PNET12345A', professionalTaxNo: '27123456789P' },
      financialProfile: { ...business().financialProfile, employeeCount: 25 }
    });
    const overGaps = getDataGaps(over20).map(g => g.fieldKey);
    expect(overGaps).toContain('registrations.epfoCode');
    expect(overGaps).toContain('registrations.esicCode');
  });

  it('requires CIN for company entity types and LLPIN for LLPs, not the other way round', () => {
    const company = getDataGaps(business({ registrations: { ...business().registrations, cin: undefined } }));
    expect(company.some(g => g.fieldKey === 'registrations.cin')).toBe(true);

    const llp = getDataGaps(business({ entityType: 'LLP', registrations: { ...business().registrations, cin: undefined, llpin: undefined } }));
    expect(llp.some(g => g.fieldKey === 'registrations.llpin')).toBe(true);
    expect(llp.some(g => g.fieldKey === 'registrations.cin')).toBe(false);
  });

  it('folds existing missingRecommendations in as accuracy-improving gaps', () => {
    const gaps = getDataGaps(business({ missingRecommendations: ['Upload LUT for exports'] }));
    const reco = gaps.find(g => g.fieldLabel === 'Upload LUT for exports');
    expect(reco?.impact).toBe('IMPROVES_ACCURACY');
    expect(reco?.affectedCategories).toEqual([]);
  });
});

describe('getComplianceHealthFacts', () => {
  const item = (overrides: Partial<ComplianceItem>): ComplianceItem => ({
    id: 'c1', businessId: 'b1', procedureId: 'p1', name: 'X', code: 'X', category: 'GST',
    status: 'UPCOMING', dueDate: '2025-01-01', daysRemaining: 1, frequency: 'MONTHLY', priority: 'LOW',
    reasonApplicable: '', requiredInformation: [], requiredDocuments: [], statutoryAuthority: '',
    officialSource: { actName: '', sectionOrRule: '', summary: '' }, workflowSteps: [],
    ...overrides
  });

  it('never includes a numeric score field', () => {
    const facts = getComplianceHealthFacts([], []);
    expect(facts).not.toHaveProperty('score');
  });

  it('excludes NOT_APPLICABLE items from totalApplicable', () => {
    const items = [item({ id: 'a', status: 'NOT_APPLICABLE' }), item({ id: 'b', status: 'COMPLETED' })];
    const facts = getComplianceHealthFacts(items, []);
    expect(facts.totalApplicable).toBe(1);
    expect(facts.notApplicableCount).toBe(1);
  });

  it('produces a concrete overdue fact when items are overdue', () => {
    const facts = getComplianceHealthFacts([item({ id: 'a', status: 'OVERDUE' })], []);
    expect(facts.facts.some(f => f.includes('1 filing overdue'))).toBe(true);
  });

  it('counts gaps with BLOCKS_* impact toward blockingGapCount, not IMPROVES_ACCURACY', () => {
    const gaps: DataGap[] = [
      { id: 'g1', fieldKey: 'x', fieldLabel: 'X', businessProfileSection: 'TAX', reason: '', impact: 'BLOCKS_FILING', affectedCategories: [] },
      { id: 'g2', fieldKey: 'y', fieldLabel: 'Y', businessProfileSection: 'TAX', reason: '', impact: 'IMPROVES_ACCURACY', affectedCategories: [] }
    ];
    expect(getComplianceHealthFacts([], gaps).blockingGapCount).toBe(1);
  });

  it('reports an all-clear fact when nothing is wrong', () => {
    const facts = getComplianceHealthFacts([item({ id: 'a', status: 'COMPLETED' })], []);
    expect(facts.facts).toEqual(['No overdue filings, missing information, or blocking profile gaps right now.']);
  });
});

describe('isActionableStatus', () => {
  it('is false only for NOT_APPLICABLE', () => {
    expect(isActionableStatus('NOT_APPLICABLE')).toBe(false);
    expect(isActionableStatus('NEEDS_INFO')).toBe(true);
    expect(isActionableStatus('OVERDUE')).toBe(true);
  });
});
