/**
 * Accounting Software & Integrations Domain Types
 * Configuration-driven model for trusted accounting platform connections.
 * Enforces read-only principles, source traceability, and strict honest connection states.
 */

export type ConnectionMethod = 
  | 'CLOUD_OAUTH'         // Cloud-to-cloud OAuth 2.0 authorization
  | 'LOCAL_DESKTOP'       // Local desktop / network gateway (ODBC / XML port)
  | 'FILE_IMPORT'         // Structured file import fallback (CSV/XLSX)
  | 'DIRECT_API';         // Future direct API partner key

export type IntegrationStatus = 
  | 'NOT_CONNECTED'       // Initial state, not connected
  | 'CONNECTING'          // Authorization or handshake in progress
  | 'CONNECTED'           // Successfully connected
  | 'CONNECTION_REQUIRED' // Credentials or permissions expired
  | 'CONNECTION_UNAVAILABLE' // Backend connector not configured yet
  | 'SYNCING'             // Synchronization in progress
  | 'SYNC_COMPLETE'       // Last sync completed successfully
  | 'SYNC_FAILED'         // Last sync failed
  | 'DISCONNECTED';       // Explicitly disconnected by user

export type SyncFrequency = 
  | 'MANUAL'
  | 'DAILY'
  | 'WEEKLY'
  | 'MONTHLY';

export type AccountingProviderId = 
  | 'tally'
  | 'zoho'
  | 'quickbooks'
  | 'busy'
  | 'cleartax'
  | 'marg';

export type AccountingDataType = 
  | 'sales_invoices'
  | 'purchase_records'
  | 'expenses'
  | 'customers'
  | 'vendors'
  | 'ledgers'
  | 'tax_records'
  | 'journal_entries'
  | 'financial_reports';

export interface PlannedAccessScope {
  accessibleItems: string[];
  restrictedItems: string[]; // What MyCA will NOT do (read-only principle)
  disclaimer: string;
}

export interface AccountingIntegrationMeta {
  id: AccountingProviderId;
  name: string;
  providerCode: string;
  category: 'Cloud' | 'Desktop / Local' | 'Hybrid';
  connectionType: ConnectionMethod;
  tagline: string;
  description: string;
  availability: 'AVAILABLE' | 'COMING_SOON';
  backendConnectorReady: boolean;
  supportedDataTypes: AccountingDataType[];
  capabilities: string[];
  plannedScope: PlannedAccessScope;
  officialWebsite: string;
  brandColor: string;
  logoSvg: string; // inline clean SVG or symbol for crisp zero-dependency rendering
}

export interface SyncSummaryMetrics {
  syncId: string;
  completedAt: string;
  durationSeconds: number;
  invoicesImported: number;
  purchaseRecordsImported: number;
  expensesImported: number;
  customersImported: number;
  vendorsImported: number;
  recordsRequiringReview: number;
  errorsCount: number;
  reviewNotes?: string[];
  status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
}

export interface AccountingConnection {
  id: string;
  businessId: string;
  provider: AccountingProviderId;
  providerName: string;
  status: IntegrationStatus;
  connectionMethod: ConnectionMethod;
  connectedAt?: string;
  lastSyncAt?: string;
  lastAttemptedSyncAt?: string;
  syncFrequency: SyncFrequency;
  organizationName?: string;
  organizationIdMasked?: string;
  isDemoConnection: boolean; // Explicit isolation of mock/demo connections
  connectionDetails?: {
    host?: string;
    port?: number;
    companyName?: string;
    authScope?: string;
  };
  lastSyncSummary?: SyncSummaryMetrics;
}

export interface SyncHistoryEntry {
  id: string;
  connectionId: string;
  provider: AccountingProviderId;
  timestamp: string;
  status: 'SUCCESS' | 'FAILED' | 'PARTIAL';
  recordsImported: number;
  durationSeconds: number;
  triggeredBy: 'SCHEDULED' | 'USER_MANUAL' | 'SYSTEM_RETRY';
  errorMessage?: string;
}

// Normalized Data Model for Unified Compliance Engine
export type UnifiedEntityType = 
  | 'TRANSACTION'
  | 'INVOICE'
  | 'PURCHASE'
  | 'EXPENSE'
  | 'CUSTOMER'
  | 'VENDOR'
  | 'LEDGER'
  | 'PAYMENT'
  | 'TAX_RECORD'
  | 'FINANCIAL_PERIOD';

export interface NormalizedAccountingRecord {
  id: string;
  sourceProvider: AccountingProviderId;
  sourceProviderName: string;
  sourceRecordId: string;
  businessId: string;
  connectionId: string;
  entityType: UnifiedEntityType;
  recordDate: string;
  accountingPeriod: string; // e.g. "April 2026"
  title: string;
  counterpartyName: string;
  counterpartyGstinMasked?: string;
  amount: number;
  taxAmount: number;
  currency: string;
  category: string;
  importedTimestamp: string;
  requiresReview: boolean;
  reviewReason?: string;
  sourceTraceabilityDetails: {
    voucherNumber?: string;
    internalRef?: string;
    ledgerHead?: string;
    sourceBatchId?: string;
  };
}

export interface AccountingDataMappingRule {
  id: string;
  sourceSystem: string;
  sourceField: string;
  unifiedMyCAField: string;
  dataType: string;
  sampleSourceValue: string;
  sampleUnifiedValue: string;
  normalizationRule: string;
}

export interface AccountingSourceReconciliationItem {
  id: string;
  period: string; // e.g. "April 2026"
  metricName: string; // e.g. "Total Sales / Outward Turnover"
  tallyAmount?: number;
  zohoAmount?: number;
  uploadedRegisterAmount: number;
  bankLinkedReceiptsAmount: number;
  varianceAmount: number;
  variancePercentage: number;
  reconciliationStatus: 'RECONCILED' | 'DIFFERENCE_IDENTIFIED' | 'NEEDS_REVIEW';
  guidanceNote: string;
}
