/**
 * Pure helpers backing the Record Upload wizard's "file processing" step.
 * Extracted verbatim from RecordUploadModal.tsx's handleProcessFile — same
 * simulated values, same rules, just made independently callable/testable.
 */
import { RecordCategory, ExtractedSummary } from '../types';
import { VALID_UPLOAD_FILE_FORMATS } from '../constants/recordUpload';

export type UploadFileFormat = typeof VALID_UPLOAD_FILE_FORMATS[number];

/** Normalizes a filename's extension to one of the supported upload formats, defaulting to PDF. */
export function normalizeFileFormat(fileName: string): UploadFileFormat {
  const ext = fileName.split('.').pop()?.toUpperCase() || 'PDF';
  return (VALID_UPLOAD_FILE_FORMATS as readonly string[]).includes(ext)
    ? (ext as UploadFileFormat)
    : 'PDF';
}

/** Formats a byte size the same way the upload wizard displays it (KB below 1MB, MB above). */
export function formatFileSize(bytes: number): string {
  const sizeKb = bytes / 1024;
  return sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${Math.round(sizeKb)} KB`;
}

/**
 * Produces the simulated "system-extracted" summary shown in the review step,
 * based on the selected record category. Mirrors the original inline switch exactly.
 */
export function simulateExtraction(category: RecordCategory): ExtractedSummary {
  if (category === 'BANK_RECORDS') {
    return {
      transactionCount: 247,
      totalCredits: 1842500,
      totalDebits: 1691240,
      openingBalance: 420800,
      closingBalance: 572060,
      currency: 'INR'
    };
  }
  if (category === 'SALES_RECORDS') {
    return {
      invoiceCount: 42,
      totalInvoiceValue: 1887500,
      taxAmountDetected: 288135,
      currency: 'INR'
    };
  }
  if (category === 'PURCHASE_RECORDS') {
    return {
      invoiceCount: 38,
      totalInvoiceValue: 1240000,
      itcAvailable: 189400,
      currency: 'INR'
    };
  }
  if (category === 'PAYROLL') {
    return {
      transactionCount: 35,
      totalDebits: 585000,
      currency: 'INR'
    };
  }
  return {
    transactionCount: 18,
    totalDebits: 48500,
    currency: 'INR'
  };
}
