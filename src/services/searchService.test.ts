import { describe, it, expect } from 'vitest';
import { searchService, SearchScope } from './searchService';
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
});
