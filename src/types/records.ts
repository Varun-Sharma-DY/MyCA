/**
 * Business Records & Evidence Domain Types
 * Designed for startup-grade compliance operations.
 * Authoritative user-provided records with explicit data trust levels.
 */

export type DataTrustLevel = 
  | 'USER_PROVIDED'        // User-provided record
  | 'SYSTEM_EXTRACTED'     // System-extracted data
  | 'RECONCILED'           // Reconciled against multiple sources
  | 'VERIFIED_REVIEWED'    // Reviewed & confirmed by customer/accountant
  | 'MISSING'              // Required record not yet provided
  | 'CONFLICTING';         // Discrepancy detected between sources

export type RecordStatus = 
  | 'UPLOADED'
  | 'PROCESSING'
  | 'PROCESSED'
  | 'NEEDS_REVIEW'
  | 'RECONCILED'
  | 'SUPERSEDED'
  | 'REJECTED'
  | 'MISSING';

export type RecordCategory = 
  | 'BANK_RECORDS'
  | 'SALES_RECORDS'
  | 'PURCHASE_RECORDS'
  | 'EXPENSE_RECORDS'
  | 'ACCOUNTING_RECORDS'
  | 'TAX_RECORDS'
  | 'PAYROLL'
  | 'OTHER_COMPLIANCE_RECORDS'
  | 'PERSONAL_FINANCES'; // Adaptive for individual salaried / freelancers

export interface RecordCategoryMeta {
  id: RecordCategory;
  name: string;
  code: string;
  description: string;
  subcategories: string[];
  applicableEntityTypes?: string[]; // If undefined, applies to all
}

export type RecordFrequency = 
  | 'WEEKLY'
  | 'MONTHLY'
  | 'QUARTERLY'
  | 'HALF_YEARLY'
  | 'ANNUALLY'
  | 'CUSTOM';

export interface RecordPeriod {
  id: string;
  label: string; // e.g. "April 2026"
  code: string;  // e.g. "2026-04"
  financialYear: string; // e.g. "FY 2026-27"
  startDate: string; // "2026-04-01"
  endDate: string;   // "2026-04-30"
  isCurrent?: boolean;
}

export interface ExtractedSummary {
  transactionCount?: number;
  totalCredits?: number;
  totalDebits?: number;
  invoiceCount?: number;
  totalInvoiceValue?: number;
  taxAmountDetected?: number;
  itcAvailable?: number;
  openingBalance?: number;
  closingBalance?: number;
  currency?: string;
}

export interface BusinessRecordItem {
  id: string;
  businessId: string;
  name: string;
  category: RecordCategory;
  subcategory: string;
  period: RecordPeriod;
  accountSource: string; // e.g. "HDFC Bank - Current (XXXX 4821)" or "TallyPrime XML Export"
  accountIdentifierMasked?: string; // e.g. "XXXX 4821" - NEVER full account number
  format: 'PDF' | 'CSV' | 'XLSX' | 'XLS' | 'JSON' | 'XML' | 'ZIP' | 'IMAGE';
  fileSizeFormatted: string;
  sha256Hash: string;
  status: RecordStatus;
  version: number;
  isCurrentVersion: boolean;
  supersededById?: string;
  userConfirmedAccuracy: boolean;
  confirmationTimestamp?: string;
  uploadedByUserName: string;
  uploadDate: string;
  storageRefKey: string;
  trustLevel: DataTrustLevel;
  extractedSummary?: ExtractedSummary;
  tags: string[];
  notes?: string;
  associatedComplianceCode?: string;
  auditTrailCount?: number;
}

// Transaction Ledger
export type TransactionLedgerCategory = 
  | 'Sales / Revenue'
  | 'Purchase'
  | 'Expense'
  | 'Salary'
  | 'Tax payment'
  | 'Loan received'
  | 'Loan repayment'
  | 'Capital introduced'
  | 'Owner withdrawal'
  | 'Inter-account transfer'
  | 'Refund'
  | 'Investment'
  | 'Interest'
  | 'Dividend'
  | 'Other'
  | 'Unknown / Needs Review';

export type ClassificationConfidence = 'HIGH' | 'MEDIUM' | 'LOW' | 'UNKNOWN';

export interface SourceTraceability {
  sourceName: string;         // e.g. "HDFC Current Account (XXXX 4821)"
  recordDocumentName: string; // e.g. "April 2026 Bank Statement.pdf"
  recordId: string;
  referenceDetail: string;    // e.g. "Page 7, Txn #184, Ref: NEFT-HDFC-99210"
  traceabilityChain: string[]; // ["Compliance conclusion: GSTR-3B Outward Supplies", "Calculated value: ₹18,42,500", "Transaction: Ref #TXN88912", "Source record: April 2026 Bank Statement, Page 7"]
}

export interface RecordTransaction {
  id: string;
  businessId: string;
  recordId: string;
  recordName: string;
  date: string;
  description: string;
  amount: number;
  type: 'CREDIT' | 'DEBIT';
  category: TransactionLedgerCategory;
  reclassificationStatus: 'ORIGINAL' | 'USER_RECLASSIFIED';
  confidenceScore: ClassificationConfidence;
  sourceTraceability: SourceTraceability;
  reconciliationStatus: 'MATCHED' | 'PARTIALLY_MATCHED' | 'UNMATCHED' | 'FLAGGED' | 'NEEDS_REVIEW';
  referenceNumber: string;
  notes?: string;
}

// Reconciliation
export type ReconciliationStreamType = 
  | 'BANK_VS_SALES'
  | 'SALES_VS_GST_REPORTED'
  | 'PURCHASE_VS_GST_ITC'
  | 'TALLY_VS_BANK'
  | 'TDS_VS_INCOME'
  | 'PROFILE_VS_RECORDS';

export type ReconciliationMatchStatus = 
  | 'MATCHED'
  | 'PARTIALLY_MATCHED'
  | 'MISSING_SOURCE'
  | 'CONFLICT'
  | 'NEEDS_REVIEW';

export interface ReconciliationStream {
  id: string;
  businessId: string;
  period: string; // e.g. "April 2026"
  streamType: ReconciliationStreamType;
  title: string;
  sourceA: {
    name: string;
    recordName?: string;
    totalAmount: number;
    count: number;
  };
  sourceB: {
    name: string;
    recordName?: string;
    totalAmount: number;
    count: number;
  };
  varianceAmount: number;
  status: ReconciliationMatchStatus;
  discrepancyNote?: string;
  resolutionRecommendation?: string;
  lastComparedAt: string;
}

// Record Schedule & Reminders
export interface RecordScheduleConfig {
  preferredFrequency: RecordFrequency;
  customDayOfMonth?: number;
  nextCollectionWindowStart: string; // "2026-05-01"
  nextCollectionWindowEnd: string;   // "2026-05-07"
  periodCoveredLabel: string;        // "April 2026"
  remindersEnabled: {
    inApp: boolean;
    email: boolean;
    whatsapp: boolean;
    push: boolean;
  };
  disclaimer: string;
}

// Audit Event
export interface RecordAuditEvent {
  id: string;
  businessId: string;
  recordId?: string;
  recordName?: string;
  timestamp: string;
  eventType: 
    | 'RECORD_UPLOADED'
    | 'EXTRACTION_COMPLETED'
    | 'USER_ACCURACY_CONFIRMED'
    | 'NEW_VERSION_SUPERSEDED'
    | 'TRANSACTION_RECLASSIFIED'
    | 'RECONCILIATION_EXECUTED'
    | 'DISCREPANCY_FLAGGED'
    | 'SCHEDULE_UPDATED'
    | 'FIELD_CONFIRMED'
    | 'FIELD_CORRECTED'
    | 'FIELD_REJECTED'
    | 'DISCREPANCY_RESOLVED'
    | 'RECORD_LINKED'
    | 'COMPLETION_RECORDED'
    | 'ESCALATION_PREPARED';
  userFullName: string;
  details: string;
  metadataHash?: string;
  versionNumber?: number;
}
