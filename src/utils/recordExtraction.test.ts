import { describe, it, expect } from 'vitest';
import { normalizeFileFormat, formatFileSize, simulateExtraction } from './recordExtraction';

describe('normalizeFileFormat', () => {
  it('upper-cases supported extensions', () => {
    expect(normalizeFileFormat('statement.pdf')).toBe('PDF');
    expect(normalizeFileFormat('ledger.XLSX')).toBe('XLSX');
    expect(normalizeFileFormat('scan.jpg')).toBe('JPG');
  });

  it('falls back to PDF for unsupported or missing extensions', () => {
    expect(normalizeFileFormat('notes.docx')).toBe('PDF');
    expect(normalizeFileFormat('README')).toBe('PDF');
  });
});

describe('formatFileSize', () => {
  it('shows whole KB up to 1 MB', () => {
    expect(formatFileSize(512 * 1024)).toBe('512 KB');
    expect(formatFileSize(1024 * 1024)).toBe('1024 KB');
  });

  it('shows one-decimal MB above 1 MB', () => {
    expect(formatFileSize(1.5 * 1024 * 1024)).toBe('1.5 MB');
  });
});

describe('simulateExtraction', () => {
  it('returns bank-statement indicators for BANK_RECORDS', () => {
    expect(simulateExtraction('BANK_RECORDS')).toEqual({
      transactionCount: 247,
      totalCredits: 1842500,
      totalDebits: 1691240,
      openingBalance: 420800,
      closingBalance: 572060,
      currency: 'INR'
    });
  });

  it('returns invoice indicators for sales and purchase records', () => {
    expect(simulateExtraction('SALES_RECORDS')).toMatchObject({ invoiceCount: 42, taxAmountDetected: 288135 });
    expect(simulateExtraction('PURCHASE_RECORDS')).toMatchObject({ invoiceCount: 38, itcAvailable: 189400 });
  });

  it('uses the generic fallback for any other category', () => {
    expect(simulateExtraction('TAX_RECORDS')).toEqual({ transactionCount: 18, totalDebits: 48500, currency: 'INR' });
  });
});
