import { describe, it, expect } from 'vitest';
import { searchService, SearchScope, editDistance, matchRanges, normalize } from './searchService';
import { ComplianceItem } from '../types/compliance';
import { DocumentRecord } from '../types/document';
import { BusinessRecordItem } from '../types/records';
import { Business } from '../types/business';

const compliance = (overrides: Partial<ComplianceItem>): ComplianceItem => ({
  id: 'c1', businessId: 'b1', procedureId: 'p1', name: 'GSTR-1 Outward Supplies Return', code: 'GSTR-1',
  category: 'GST', status: 'DUE_SOON', dueDate: '2025-05-11', daysRemaining: 4, frequency: 'MONTHLY',
  priority: 'HIGH', reasonApplicable: 'GST registered business', requiredInformation: [], requiredDocuments: [],
  statutoryAuthority: 'GSTN', officialSource: { actName: '', sectionOrRule: '', summary: '' }, workflowSteps: [],
  ...overrides
});

const document = (overrides: Partial<DocumentRecord>): DocumentRecord => ({
  id: 'd1', businessId: 'b1', name: 'April Bank Statement.pdf', type: 'FINANCIAL_STATEMENT', category: 'GST',
  fileSizeFormatted: '1 MB', mimeType: 'application/pdf', uploadDate: '2025-05-01', status: 'VERIFIED',
  storageRefKey: '', downloadUrl: '#', tags: ['bank'], uploadedByUserName: 'Test',
  ...overrides
});

const record = (overrides: Partial<BusinessRecordItem>): BusinessRecordItem => ({
  id: 'r1', businessId: 'b1', name: 'HDFC April Statement', category: 'BANK_RECORDS', subcategory: '',
  period: { id: 'p', label: 'April 2026', code: '2026-04', financialYear: 'FY 2026-27', startDate: '2026-04-01', endDate: '2026-04-30' },
  accountSource: 'HDFC Bank', format: 'PDF', fileSizeFormatted: '1 KB', sha256Hash: '', status: 'PROCESSED',
  version: 1, isCurrentVersion: true, userConfirmedAccuracy: true, uploadedByUserName: 'Test',
  uploadDate: '2026-04-30', storageRefKey: '', trustLevel: 'USER_PROVIDED', tags: [],
  ...overrides
});

const business: Business = {
  id: 'biz_1', legalName: 'Sharma Engineering Private Limited', tradeName: 'Sharma Precision',
  entityType: 'PRIVATE_LIMITED', incorporationDate: '2019-04-18',
  registrations: { pan: 'AAACS8921K', gstin: '27AAACS8921K1Z4' },
  operations: { state: 'Maharashtra', operatingCities: [], registeredAddress: 'Pune, Maharashtra', industry: 'Automotive', natureOfBusiness: 'MANUFACTURING', productsServices: [], hasExportActivity: true, hasImportActivity: false },
  financialProfile: { turnoverRange: '5CR_TO_50CR', approxAnnualTurnoverInr: 0, employeeCount: 35, monthlyPayrollInr: 0, financialYear: '2024-2025' },
  profileCompletionPercentage: 88, missingRecommendations: [], members: [], complianceHealthScore: 84,
  createdAt: '', updatedAt: ''
};

const emptyScope: SearchScope = { compliances: [], documents: [], records: [], business: null };

describe('searchService.search', () => {
  it('returns nothing for queries shorter than 2 characters', () => {
    expect(searchService.search('g', emptyScope)).toEqual([]);
    expect(searchService.search('', emptyScope)).toEqual([]);
  });

  it('matches compliance items by name and code, and carries the compliance id through', () => {
    const results = searchService.search('gstr-1', { ...emptyScope, compliances: [compliance({})] });
    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({ type: 'COMPLIANCE', complianceId: 'c1', navigateTab: 'compliance' });
  });

  it('matches documents by name and tags, and points to the documents tab', () => {
    const results = searchService.search('bank statement', { ...emptyScope, documents: [document({})] });
    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({ type: 'DOCUMENT', navigateTab: 'documents' });
  });

  it('matches business records by account source', () => {
    const results = searchService.search('hdfc', { ...emptyScope, records: [record({})] });
    expect(results).toHaveLength(1);
    expect(results[0].type).toBe('RECORD');
  });

  it('matches business profile facts (e.g. GSTIN) and routes to the business tab', () => {
    const results = searchService.search('27AAACS8921K1Z4', { ...emptyScope, business });
    expect(results.some(r => r.type === 'BUSINESS_INFO' && r.navigateTab === 'business')).toBe(true);
  });

  it('is case-insensitive and matches across all categories at once', () => {
    const results = searchService.search('SHARMA', {
      compliances: [compliance({ reasonApplicable: 'Applies to Sharma Engineering' })],
      documents: [],
      records: [record({ name: 'Sharma Ledger' })],
      business
    });
    const types = new Set(results.map(r => r.type));
    expect(types.has('COMPLIANCE')).toBe(true);
    expect(types.has('RECORD')).toBe(true);
    expect(types.has('BUSINESS_INFO')).toBe(true);
  });

  it('returns no results when nothing matches', () => {
    expect(searchService.search('zzz-no-match-zzz', { ...emptyScope, compliances: [compliance({})], business })).toEqual([]);
  });

  it('tolerates small typos in longer words', () => {
    const scope = { ...emptyScope, compliances: [compliance({ name: 'GSTR-3B Monthly Summary Return', code: 'GSTR-3B' })] };
    expect(searchService.search('summry return', scope)).toHaveLength(1);
    expect(searchService.search('montly', scope)).toHaveLength(1);
  });

  it('does not apply typo tolerance to short words, so unrelated codes do not match', () => {
    const scope = { ...emptyScope, compliances: [compliance({ name: 'TDS Deposit', code: 'TDS-281' })] };
    expect(searchService.search('tcs', scope)).toEqual([]);
  });

  it('understands common compliance abbreviations', () => {
    const scope = { ...emptyScope, compliances: [compliance({ name: 'Provident Fund Monthly Contribution', code: 'EPF-ECR', category: 'PAYROLL' })] };
    expect(searchService.search('pf', scope)).toHaveLength(1);
  });

  it('requires every word of the query to match', () => {
    const scope = { ...emptyScope, compliances: [compliance({})] };
    expect(searchService.search('gstr-1 payroll', scope)).toEqual([]);
  });

  it('ranks a direct name match above an incidental mention', () => {
    const results = searchService.search('outward supplies', {
      ...emptyScope,
      compliances: [
        compliance({ id: 'c2', name: 'Annual Return', code: 'GSTR-9', reasonApplicable: 'Summarises outward supplies for the year' }),
        compliance({ id: 'c1' })
      ]
    });
    expect(results.map(r => r.complianceId)).toEqual(['c1', 'c2']);
  });

  it('hides registration identifiers when the scope does not allow them', () => {
    const results = searchService.search('27AAACS8921K1Z4', { ...emptyScope, business, includeIdentifiers: false });
    expect(results).toEqual([]);
  });

  it('returns highlight ranges for the matched part of the title', () => {
    const [result] = searchService.search('outward', { ...emptyScope, compliances: [compliance({})] });
    const [start, end] = result.titleRanges![0];
    expect(result.title.slice(start, end)).toBe('Outward');
  });
});

describe('search text helpers', () => {
  it('normalizes case and punctuation', () => {
    expect(normalize('GSTR-3B / Annual')).toBe('gstr 3b annual');
  });

  it('counts adjacent transpositions as a single edit', () => {
    expect(editDistance('recieve', 'receive')).toBe(1);
    expect(editDistance('abc', 'xyz', 1)).toBeGreaterThan(1);
  });

  it('merges overlapping highlight ranges', () => {
    expect(matchRanges('Bank statement', 'bank ban')).toEqual([[0, 4]]);
  });
});
