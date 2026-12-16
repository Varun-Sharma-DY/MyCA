import { 
  AccountingIntegrationMeta, 
  AccountingConnection, 
  SyncHistoryEntry,
  NormalizedAccountingRecord,
  AccountingDataMappingRule,
  AccountingSourceReconciliationItem,
  SyncSummaryMetrics,
  SyncFrequency,
  AccountingProviderId
} from '../types/integrations';
import { integrationsRepository } from '../repositories/integrationsRepository';

// Supported Accounting Software Providers (Strictly Approved by MyCA)
export const APPROVED_ACCOUNTING_PLATFORMS: AccountingIntegrationMeta[] = [
  {
    id: 'tally',
    name: 'TallyPrime',
    providerCode: 'TALLY_PRIME',
    category: 'Desktop / Local',
    connectionType: 'LOCAL_DESKTOP',
    tagline: 'Accounting & business management software',
    description: 'Connect to your local or networked TallyPrime installation to stream ledgers, vouchers, and statutory data.',
    availability: 'AVAILABLE',
    backendConnectorReady: false, // Honest state: local connector agent configuration required
    brandColor: '#005a9c',
    officialWebsite: 'https://tallysolutions.com',
    logoSvg: 'tally',
    supportedDataTypes: [
      'sales_invoices',
      'purchase_records',
      'expenses',
      'customers',
      'vendors',
      'ledgers',
      'tax_records',
      'journal_entries',
      'financial_reports'
    ],
    capabilities: [
      'Sales & Purchase Vouchers',
      'Sundry Debtors & Creditors',
      'GST & TDS Tax Ledgers',
      'Trial Balance & P&L Extraction',
      'Multi-Company Matching'
    ],
    plannedScope: {
      accessibleItems: [
        'Sales vouchers and outward invoices',
        'Purchase vouchers and input tax credits',
        'Chart of Accounts and ledger master groups',
        'Statutory GST, TDS, and TCS tax heads',
        'Bank and cash payment vouchers'
      ],
      restrictedItems: [
        'Cannot modify or create any Tally vouchers',
        'Cannot delete transactions or alter ledger balances',
        'Cannot access payroll details without explicit authorization',
        'Cannot alter company configuration or security controls'
      ],
      disclaimer: 'Planned access scope: Read-only access. MyCA retrieves and normalizes data for statutory reconciliation and will never modify your accounting books.'
    }
  },
  {
    id: 'zoho',
    name: 'Zoho Books',
    providerCode: 'ZOHO_BOOKS',
    category: 'Cloud',
    connectionType: 'CLOUD_OAUTH',
    tagline: 'Cloud accounting software for growing businesses',
    description: 'Connect your cloud-hosted Zoho Books organization via secure OAuth authorization for automatic daily synchronization.',
    availability: 'AVAILABLE',
    backendConnectorReady: true,
    brandColor: '#e42528',
    officialWebsite: 'https://www.zoho.com/books',
    logoSvg: 'zoho',
    supportedDataTypes: [
      'sales_invoices',
      'purchase_records',
      'expenses',
      'customers',
      'vendors',
      'ledgers',
      'tax_records',
      'financial_reports'
    ],
    capabilities: [
      'Automated Invoices & Credit Notes',
      'Vendor Bills & Expense Tracking',
      'Customer & Vendor Directories',
      'GSTR-1 & GSTR-3B Tax Reports',
      'Multi-Currency Currency Conversions'
    ],
    plannedScope: {
      accessibleItems: [
        'Invoices, credit notes, and customer accounts',
        'Bills, purchase orders, and vendor records',
        'Operational expenses and debit notes',
        'Tax summary reports (GST, TDS, cess)',
        'Chart of accounts and general ledger'
      ],
      restrictedItems: [
        'Cannot create, edit, or issue customer invoices',
        'Cannot modify bank transactions or delete receipts',
        'Cannot initiate payments or vendor disbursements',
        'Cannot change organizational settings or user roles'
      ],
      disclaimer: 'Planned access scope: Read-only access. MyCA connects using backend OAuth tokens and will never alter your financial records.'
    }
  },
  {
    id: 'quickbooks',
    name: 'Intuit QuickBooks',
    providerCode: 'QUICKBOOKS_ONLINE',
    category: 'Cloud',
    connectionType: 'CLOUD_OAUTH',
    tagline: 'Cloud-based business accounting & payroll',
    description: 'Upcoming native connector for QuickBooks Online cloud organizations and multi-currency ledgers.',
    availability: 'COMING_SOON',
    backendConnectorReady: false,
    brandColor: '#2ca01c',
    officialWebsite: 'https://quickbooks.intuit.com',
    logoSvg: 'quickbooks',
    supportedDataTypes: [
      'sales_invoices',
      'purchase_records',
      'expenses',
      'customers',
      'vendors',
      'financial_reports'
    ],
    capabilities: [
      'Sales Receipts & Customer Invoices',
      'Bills & Vendor Payments',
      'P&L and Balance Sheet'
    ],
    plannedScope: {
      accessibleItems: ['Invoices', 'Expenses', 'Customers', 'Vendor bills'],
      restrictedItems: ['Cannot modify accounting transactions'],
      disclaimer: 'Connector in active development by MyCA engineering.'
    }
  },
  {
    id: 'busy',
    name: 'Busy Accounting Software',
    providerCode: 'BUSY_ACC',
    category: 'Desktop / Local',
    connectionType: 'LOCAL_DESKTOP',
    tagline: 'Enterprise accounting software for Indian MSMEs',
    description: 'Dedicated desktop connector for Busy Accounting MSME installations with GST billing integration.',
    availability: 'COMING_SOON',
    backendConnectorReady: false,
    brandColor: '#f37021',
    officialWebsite: 'https://busy.in',
    logoSvg: 'busy',
    supportedDataTypes: [
      'sales_invoices',
      'purchase_records',
      'expenses',
      'ledgers',
      'tax_records'
    ],
    capabilities: [
      'GST Compliant Invoicing',
      'Inventory & Stock Ledgers',
      'Multi-Branch Accounting'
    ],
    plannedScope: {
      accessibleItems: ['Vouchers', 'Ledger Masters', 'Tax Summaries'],
      restrictedItems: ['Cannot alter Busy database files'],
      disclaimer: 'Connector in development for certified Busy partners.'
    }
  },
  {
    id: 'marg',
    name: 'Marg ERP 9+',
    providerCode: 'MARG_ERP',
    category: 'Desktop / Local',
    connectionType: 'LOCAL_DESKTOP',
    tagline: 'Specialized pharma, retail & FMCG accounting',
    description: 'Desktop data bridge for Marg ERP pharma and retail batch tracking systems.',
    availability: 'COMING_SOON',
    backendConnectorReady: false,
    brandColor: '#1a5276',
    officialWebsite: 'https://marrerp.com',
    logoSvg: 'marg',
    supportedDataTypes: [
      'sales_invoices',
      'purchase_records',
      'tax_records'
    ],
    capabilities: [
      'Batch-wise Billing',
      'FMCG Distribution Ledgers'
    ],
    plannedScope: {
      accessibleItems: ['Sales Invoices', 'GST Registers'],
      restrictedItems: ['Cannot modify billing records'],
      disclaimer: 'Connector scheduled for future release.'
    }
  }
];

// Initial Demo Connection State for Sharma Engineering Pvt. Ltd.
const DEFAULT_CONNECTIONS: AccountingConnection[] = [
  {
    id: 'conn-zoho-01',
    businessId: 'demo-b1',
    provider: 'zoho',
    providerName: 'Zoho Books',
    status: 'CONNECTED',
    connectionMethod: 'CLOUD_OAUTH',
    connectedAt: '2026-08-10T14:30:00Z',
    lastSyncAt: '17 Sep 2026, 10:42 PM',
    lastAttemptedSyncAt: '17 Sep 2026, 10:42 PM',
    syncFrequency: 'DAILY',
    organizationName: 'Sharma Engineering Pvt. Ltd.',
    organizationIdMasked: 'org_zh_90124',
    isDemoConnection: true,
    connectionDetails: {
      authScope: 'ZohoBooks.fullaccess.READONLY'
    },
    lastSyncSummary: {
      syncId: 'sync-zh-8841',
      completedAt: '17 Sep 2026, 10:42 PM',
      durationSeconds: 14,
      invoicesImported: 1248,
      purchaseRecordsImported: 843,
      expensesImported: 426,
      customersImported: 138,
      vendorsImported: 74,
      recordsRequiringReview: 12,
      errorsCount: 0,
      reviewNotes: [
        '8 invoices have unregistered customer GSTIN with inter-state POS',
        '4 purchase records have missing HSN summary codes'
      ],
      status: 'SUCCESS'
    }
  },
  {
    id: 'conn-tally-01',
    businessId: 'demo-b1',
    provider: 'tally',
    providerName: 'TallyPrime',
    status: 'NOT_CONNECTED',
    connectionMethod: 'LOCAL_DESKTOP',
    syncFrequency: 'DAILY',
    isDemoConnection: true,
    connectionDetails: {
      host: '127.0.0.1',
      port: 9000,
      companyName: 'Sharma Engineering Pvt. Ltd.'
    }
  }
];

// Normalized Mock Records for Source Traceability
const SAMPLE_NORMALIZED_RECORDS: NormalizedAccountingRecord[] = [
  {
    id: 'norm-rec-001',
    sourceProvider: 'tally',
    sourceProviderName: 'TallyPrime',
    sourceRecordId: 'TP-VCH-2026-04-184',
    businessId: 'demo-b1',
    connectionId: 'conn-tally-01',
    entityType: 'TRANSACTION',
    recordDate: '2026-04-18',
    accountingPeriod: 'April 2026',
    title: 'Precision Machining Services - Phase 2',
    counterpartyName: 'Tata Motors Limited',
    counterpartyGstinMasked: '27AAACT2727Q1ZT',
    amount: 1240000,
    taxAmount: 223200,
    currency: 'INR',
    category: 'Sales / Revenue',
    importedTimestamp: '17 Sep 2026, 10:42 PM',
    requiresReview: false,
    sourceTraceabilityDetails: {
      voucherNumber: 'TP-VCH-2026-04-184',
      internalRef: 'ODBC/XML Batch #881',
      ledgerHead: 'Sales Accounts > Domestic Turnkey'
    }
  },
  {
    id: 'norm-rec-002',
    sourceProvider: 'zoho',
    sourceProviderName: 'Zoho Books',
    sourceRecordId: 'INV-2026-0091',
    businessId: 'demo-b1',
    connectionId: 'conn-zoho-01',
    entityType: 'INVOICE',
    recordDate: '2026-04-12',
    accountingPeriod: 'April 2026',
    title: 'Supply of CNC Turned Components',
    counterpartyName: 'Mahindra & Mahindra Ltd',
    counterpartyGstinMasked: '27AAACM1234F1Z8',
    amount: 885000,
    taxAmount: 159300,
    currency: 'INR',
    category: 'Sales / Revenue',
    importedTimestamp: '17 Sep 2026, 10:42 PM',
    requiresReview: false,
    sourceTraceabilityDetails: {
      voucherNumber: 'INV-2026-0091',
      internalRef: 'API ID: zh_inv_9981240',
      ledgerHead: 'Sales Invoices'
    }
  },
  {
    id: 'norm-rec-003',
    sourceProvider: 'zoho',
    sourceProviderName: 'Zoho Books',
    sourceRecordId: 'BILL-2026-0412',
    businessId: 'demo-b1',
    connectionId: 'conn-zoho-01',
    entityType: 'PURCHASE',
    recordDate: '2026-04-08',
    accountingPeriod: 'April 2026',
    title: 'Raw Alloy Steel Rods (Grade EN8)',
    counterpartyName: 'Jindal Steel & Power Ltd',
    counterpartyGstinMasked: '27AAACJ5512B1ZP',
    amount: 620000,
    taxAmount: 111600,
    currency: 'INR',
    category: 'Purchase',
    importedTimestamp: '17 Sep 2026, 10:42 PM',
    requiresReview: true,
    reviewReason: 'ITC mismatch between Zoho Bill and GSTR-2B monthly summary (₹12,400 variance)',
    sourceTraceabilityDetails: {
      voucherNumber: 'BILL-2026-0412',
      internalRef: 'API ID: zh_bill_331902',
      ledgerHead: 'Raw Material Purchases'
    }
  },
  {
    id: 'norm-rec-004',
    sourceProvider: 'tally',
    sourceProviderName: 'TallyPrime',
    sourceRecordId: 'TP-EXP-2026-04-099',
    businessId: 'demo-b1',
    connectionId: 'conn-tally-01',
    entityType: 'EXPENSE',
    recordDate: '2026-04-22',
    accountingPeriod: 'April 2026',
    title: 'Factory Electric Utility Power Bill',
    counterpartyName: 'Maharashtra State Electricity Distribution',
    counterpartyGstinMasked: '27AAACM1231E1ZA',
    amount: 148500,
    taxAmount: 0,
    currency: 'INR',
    category: 'Expense',
    importedTimestamp: '17 Sep 2026, 10:42 PM',
    requiresReview: false,
    sourceTraceabilityDetails: {
      voucherNumber: 'TP-EXP-2026-04-099',
      internalRef: 'Cash/Bank Payment Voucher #412',
      ledgerHead: 'Direct Manufacturing Expenses > Power & Fuel'
    }
  }
];

// Unified Data Mapping Rules
const SAMPLE_MAPPING_RULES: AccountingDataMappingRule[] = [
  {
    id: 'map-1',
    sourceSystem: 'TallyPrime',
    sourceField: 'Ledger Name (Sundry Debtors)',
    unifiedMyCAField: 'Customer Ledger (Customer Master)',
    dataType: 'String',
    sampleSourceValue: 'Tata Motors Domestic A/c',
    sampleUnifiedValue: 'Tata Motors Limited',
    normalizationRule: 'Regex match against PAN and Registered GSTIN legal name'
  },
  {
    id: 'map-2',
    sourceSystem: 'TallyPrime',
    sourceField: 'Sales Voucher (Voucher Type: Sales)',
    unifiedMyCAField: 'Sales Transaction (Turnover Head)',
    dataType: 'Currency & Line Items',
    sampleSourceValue: 'Vch #184 | ₹12,40,000 (IGST 18%)',
    sampleUnifiedValue: 'Amount: ₹12,40,000 | Tax: ₹2,23,200',
    normalizationRule: 'Deconstruct tax headers (CGST, SGST, IGST) to standard GSTR-1 outward tables'
  },
  {
    id: 'map-3',
    sourceSystem: 'Zoho Books',
    sourceField: 'customer_invoices (status: paid/sent)',
    unifiedMyCAField: 'Sales Invoice (Outward Supplies)',
    dataType: 'JSON Invoice Object',
    sampleSourceValue: 'INV-2026-0091 | ₹8,85,000',
    sampleUnifiedValue: 'Invoice: INV-2026-0091 | Taxable: ₹7,50,000',
    normalizationRule: 'Normalize Place of Supply (POS) code and SAC/HSN tariff classifications'
  },
  {
    id: 'map-4',
    sourceSystem: 'Zoho Books',
    sourceField: 'vendor_bills (status: open/paid)',
    unifiedMyCAField: 'Purchase Transaction (ITC Eligibility)',
    dataType: 'JSON Bill Object',
    sampleSourceValue: 'BILL-2026-0412 | ₹6,20,000',
    sampleUnifiedValue: 'Purchase: ₹6,20,000 | Eligible ITC: ₹1,11,600',
    normalizationRule: 'Evaluate Section 16(2) 4-condition ITC eligibility matrix'
  },
  {
    id: 'map-5',
    sourceSystem: 'TallyPrime',
    sourceField: 'Statutory Taxes (Duties & Taxes Group)',
    unifiedMyCAField: 'Tax Ledger (Output / Input Clearing)',
    dataType: 'Ledger Balances',
    sampleSourceValue: 'CGST Input Credit Ledger (Dr. ₹3,40,000)',
    sampleUnifiedValue: 'Electronic Credit Ledger Preliminary Balance',
    normalizationRule: 'Cross-reference with GST portal cash/credit ledger dumps'
  }
];

// Multi-Source Reconciliation Variance Checks
const SAMPLE_VARIANCE_CHECKS: AccountingSourceReconciliationItem[] = [
  {
    id: 'var-1',
    period: 'April 2026',
    metricName: 'Total Sales / Outward Turnover',
    tallyAmount: 5000000,
    zohoAmount: 5000000,
    uploadedRegisterAmount: 5020000,
    bankLinkedReceiptsAmount: 5110000,
    varianceAmount: 20000,
    variancePercentage: 0.4,
    reconciliationStatus: 'DIFFERENCE_IDENTIFIED',
    guidanceNote: 'These sources contain differences that may require reconciliation. Uploaded sales register shows ₹20,000 higher turnover than accounting software ledgers.'
  },
  {
    id: 'var-2',
    period: 'April 2026',
    metricName: 'Input Tax Credit (ITC - Purchases)',
    tallyAmount: 485000,
    zohoAmount: 485000,
    uploadedRegisterAmount: 492000,
    bankLinkedReceiptsAmount: 485000,
    varianceAmount: 7000,
    variancePercentage: 1.44,
    reconciliationStatus: 'DIFFERENCE_IDENTIFIED',
    guidanceNote: 'Uploaded purchase register includes 1 invoice (₹7,000 tax) not yet entered in accounting software or pending in GSTR-2B.'
  },
  {
    id: 'var-3',
    period: 'April 2026',
    metricName: 'Advance Tax & TDS Deductions',
    tallyAmount: 112000,
    zohoAmount: 112000,
    uploadedRegisterAmount: 112000,
    bankLinkedReceiptsAmount: 112000,
    varianceAmount: 0,
    variancePercentage: 0,
    reconciliationStatus: 'RECONCILED',
    guidanceNote: 'Full parity between accounting ledgers, Form 26AS, and bank debits.'
  }
];

// Sync History Entries
const SAMPLE_SYNC_HISTORY: SyncHistoryEntry[] = [
  {
    id: 'hist-01',
    connectionId: 'conn-zoho-01',
    provider: 'zoho',
    timestamp: '17 Sep 2026, 10:42 PM',
    status: 'SUCCESS',
    recordsImported: 1248,
    durationSeconds: 14,
    triggeredBy: 'SCHEDULED'
  },
  {
    id: 'hist-02',
    connectionId: 'conn-zoho-01',
    provider: 'zoho',
    timestamp: '16 Sep 2026, 11:00 PM',
    status: 'SUCCESS',
    recordsImported: 1197,
    durationSeconds: 12,
    triggeredBy: 'SCHEDULED'
  },
  {
    id: 'hist-03',
    connectionId: 'conn-zoho-01',
    provider: 'zoho',
    timestamp: '15 Sep 2026, 09:15 AM',
    status: 'FAILED',
    recordsImported: 0,
    durationSeconds: 5,
    triggeredBy: 'USER_MANUAL',
    errorMessage: 'OAuth token refresh expired or scope re-authorization required'
  },
  {
    id: 'hist-04',
    connectionId: 'conn-zoho-01',
    provider: 'zoho',
    timestamp: '14 Sep 2026, 11:00 PM',
    status: 'SUCCESS',
    recordsImported: 1180,
    durationSeconds: 13,
    triggeredBy: 'SCHEDULED'
  }
];

class IntegrationsService {
  private connections: AccountingConnection[] = [];

  constructor() {
    this.loadConnections();
  }

  private loadConnections() {
    try {
      const stored = integrationsRepository.getRawConnections();
      if (stored) {
        this.connections = JSON.parse(stored);
      } else {
        this.connections = [...DEFAULT_CONNECTIONS];
        this.saveConnections();
      }
    } catch {
      this.connections = [...DEFAULT_CONNECTIONS];
    }
  }

  private saveConnections() {
    try {
      integrationsRepository.setRawConnections(JSON.stringify(this.connections));
    } catch {
      // storage full or disabled
    }
  }

  public getSupportedPlatforms(): AccountingIntegrationMeta[] {
    return APPROVED_ACCOUNTING_PLATFORMS;
  }

  public getPlatformById(id: AccountingProviderId): AccountingIntegrationMeta | undefined {
    return APPROVED_ACCOUNTING_PLATFORMS.find(p => p.id === id);
  }

  public async getConnections(businessId: string): Promise<AccountingConnection[]> {
    return this.connections.filter(c => c.businessId === businessId);
  }

  public async getConnectionByProvider(businessId: string, provider: AccountingProviderId): Promise<AccountingConnection | undefined> {
    return this.connections.find(c => c.businessId === businessId && c.provider === provider);
  }

  // Connect Platform (Explicitly isolated as demo connection in prototype environment)
  public async connectPlatform(
    businessId: string,
    provider: AccountingProviderId,
    details?: {
      organizationName?: string;
      organizationIdMasked?: string;
      host?: string;
      port?: number;
      companyName?: string;
    }
  ): Promise<AccountingConnection> {
    const meta = this.getPlatformById(provider);
    if (!meta) throw new Error('Unsupported accounting software provider.');

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + 
      ', ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    let existing = this.connections.find(c => c.businessId === businessId && c.provider === provider);

    if (existing) {
      existing.status = 'CONNECTED';
      existing.connectedAt = now.toISOString();
      existing.lastSyncAt = formattedDate;
      existing.organizationName = details?.organizationName || existing.organizationName || 'Sharma Engineering Pvt. Ltd.';
      existing.organizationIdMasked = details?.organizationIdMasked || existing.organizationIdMasked || (provider === 'zoho' ? 'org_zh_90124' : undefined);
      existing.connectionDetails = {
        ...existing.connectionDetails,
        ...details
      };
      existing.isDemoConnection = true;
    } else {
      existing = {
        id: `conn-${provider}-${Date.now()}`,
        businessId,
        provider,
        providerName: meta.name,
        status: 'CONNECTED',
        connectionMethod: meta.connectionType,
        connectedAt: now.toISOString(),
        lastSyncAt: formattedDate,
        syncFrequency: 'DAILY',
        organizationName: details?.organizationName || 'Sharma Engineering Pvt. Ltd.',
        organizationIdMasked: details?.organizationIdMasked || (provider === 'zoho' ? 'org_zh_90124' : undefined),
        isDemoConnection: true,
        connectionDetails: details,
        lastSyncSummary: {
          syncId: `sync-${provider}-${Date.now()}`,
          completedAt: formattedDate,
          durationSeconds: 11,
          invoicesImported: provider === 'tally' ? 1420 : 1248,
          purchaseRecordsImported: provider === 'tally' ? 890 : 843,
          expensesImported: provider === 'tally' ? 390 : 426,
          customersImported: 138,
          vendorsImported: 74,
          recordsRequiringReview: 12,
          errorsCount: 0,
          status: 'SUCCESS'
        }
      };
      this.connections.push(existing);
    }

    this.saveConnections();
    return existing;
  }

  // Disconnect Platform (Preserves historical data per data retention policy)
  public async disconnectPlatform(businessId: string, provider: AccountingProviderId): Promise<boolean> {
    const conn = this.connections.find(c => c.businessId === businessId && c.provider === provider);
    if (!conn) return false;

    conn.status = 'DISCONNECTED';
    this.saveConnections();
    return true;
  }

  // Update Sync Frequency & Settings
  public async updateSyncSettings(
    businessId: string, 
    provider: AccountingProviderId, 
    frequency: SyncFrequency
  ): Promise<AccountingConnection> {
    const conn = this.connections.find(c => c.businessId === businessId && c.provider === provider);
    if (!conn) throw new Error('Connection not found.');

    conn.syncFrequency = frequency;
    this.saveConnections();
    return conn;
  }

  // Execute Immediate Data Sync Simulation
  public async syncNow(businessId: string, provider: AccountingProviderId): Promise<SyncSummaryMetrics> {
    const conn = this.connections.find(c => c.businessId === businessId && c.provider === provider);
    if (!conn) throw new Error('Connection not found.');

    conn.status = 'SYNCING';
    this.saveConnections();

    // Small simulated network sync delay
    await new Promise(resolve => setTimeout(resolve, 1400));

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + 
      ', ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const summary: SyncSummaryMetrics = {
      syncId: `sync-${provider}-${Date.now()}`,
      completedAt: formattedDate,
      durationSeconds: 12,
      invoicesImported: provider === 'tally' ? 1420 : 1248,
      purchaseRecordsImported: provider === 'tally' ? 890 : 843,
      expensesImported: provider === 'tally' ? 390 : 426,
      customersImported: 138,
      vendorsImported: 74,
      recordsRequiringReview: 12,
      errorsCount: 0,
      reviewNotes: [
        '8 invoices flagged for buyer state code verification',
        '4 bills have HSN classification differences against supplier GSTR-1'
      ],
      status: 'SUCCESS'
    };

    conn.status = 'CONNECTED';
    conn.lastSyncAt = formattedDate;
    conn.lastSyncSummary = summary;
    this.saveConnections();

    return summary;
  }

  public getSyncHistory(connectionId?: string): SyncHistoryEntry[] {
    if (connectionId) {
      return SAMPLE_SYNC_HISTORY.filter(h => h.connectionId === connectionId);
    }
    return SAMPLE_SYNC_HISTORY;
  }

  public getNormalizedRecords(): NormalizedAccountingRecord[] {
    return SAMPLE_NORMALIZED_RECORDS;
  }

  public getDataMappingRules(): AccountingDataMappingRule[] {
    return SAMPLE_MAPPING_RULES;
  }

  public getVarianceChecks(): AccountingSourceReconciliationItem[] {
    return SAMPLE_VARIANCE_CHECKS;
  }

  public resetDemoData() {
    this.connections = [...DEFAULT_CONNECTIONS];
    this.saveConnections();
  }
}

export const integrationsService = new IntegrationsService();
