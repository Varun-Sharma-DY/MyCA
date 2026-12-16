import { 
  BusinessRecordItem, 
  RecordCategoryMeta, 
  RecordPeriod, 
  RecordTransaction, 
  ReconciliationStream, 
  RecordScheduleConfig, 
  RecordAuditEvent 
} from '../../types';

export const RECORD_PERIODS: RecordPeriod[] = [
  {
    id: 'period-2026-04',
    label: 'April 2026',
    code: '2026-04',
    financialYear: 'FY 2026-27',
    startDate: '2026-04-01',
    endDate: '2026-04-30',
    isCurrent: true,
  },
  {
    id: 'period-2026-03',
    label: 'March 2026',
    code: '2026-03',
    financialYear: 'FY 2025-26',
    startDate: '2026-03-01',
    endDate: '2026-03-31',
    isCurrent: false,
  },
  {
    id: 'period-2026-02',
    label: 'February 2026',
    code: '2026-02',
    financialYear: 'FY 2025-26',
    startDate: '2026-02-01',
    endDate: '2026-02-28',
    isCurrent: false,
  },
  {
    id: 'period-2026-q1',
    label: 'Q1 FY 2026-27',
    code: '2026-Q1',
    financialYear: 'FY 2026-27',
    startDate: '2026-04-01',
    endDate: '2026-06-30',
    isCurrent: false,
  },
  {
    id: 'period-2025-26',
    label: 'Full Year FY 2025-26',
    code: '2025-26',
    financialYear: 'FY 2025-26',
    startDate: '2025-04-01',
    endDate: '2026-03-31',
    isCurrent: false,
  }
];

export const RECORD_CATEGORIES: RecordCategoryMeta[] = [
  {
    id: 'BANK_RECORDS',
    name: 'Bank Records',
    code: 'CAT-A',
    description: 'Current accounts, savings, CC/OD facility, and payment processor settlements.',
    subcategories: [
      'Primary Current Account Statement',
      'Secondary / Escrow Account Statement',
      'Corporate Credit / Debit Card Statement',
      'Payment Gateway Settlement Register (Razorpay/Stripe)'
    ]
  },
  {
    id: 'SALES_RECORDS',
    name: 'Sales Records',
    code: 'CAT-B',
    description: 'B2B/B2C sales registers, GST tax invoices, export invoices, and credit/debit notes.',
    subcategories: [
      'Monthly Sales Register (Excel/CSV)',
      'B2B Tax Invoices Batch',
      'Credit Notes & Debit Notes Register',
      'E-Invoicing & E-Way Bill Logs',
      'Export Invoices (LUT / IGST)'
    ]
  },
  {
    id: 'PURCHASE_RECORDS',
    name: 'Purchase Records',
    code: 'CAT-C',
    description: 'Vendor bills, raw material inwards, capital goods purchases, and debit notes.',
    subcategories: [
      'Purchase Register (Excel/CSV)',
      'Vendor Invoices & Goods Inward Notes',
      'Capital Asset Purchase Bills',
      'Vendor Credit/Debit Notes'
    ]
  },
  {
    id: 'EXPENSE_RECORDS',
    name: 'Expense Records',
    code: 'CAT-D',
    description: 'Operating expenses, utility bills, SaaS subscriptions, rent, and travel vouchers.',
    subcategories: [
      'Operational Expense Bills & Vouchers',
      'Office Rent & Lease Invoices',
      'Professional & Legal Fees Invoices',
      'Director Travel & Reimbursement Slips'
    ]
  },
  {
    id: 'ACCOUNTING_RECORDS',
    name: 'Accounting Records',
    code: 'CAT-E',
    description: 'TallyPrime XML/Excel exports, Zoho/QuickBooks backups, Trial Balance & Balance Sheets.',
    subcategories: [
      'Tally / TallyPrime XML Daybook Export',
      'General Ledger (GL) Export',
      'Trial Balance Report',
      'Provisional Profit & Loss and Balance Sheet'
    ]
  },
  {
    id: 'TAX_RECORDS',
    name: 'Tax Records',
    code: 'CAT-F',
    description: 'GST returns, paid challans, TDS/TCS computation sheets, and Form 26AS/AIS.',
    subcategories: [
      'GSTR-1 Filed JSON / PDF',
      'GSTR-3B Filed Summary & ARN',
      'GSTR-2B Auto-Drafted ITC Statement',
      'TDS Challan (ITNS 281) & Form 26AS',
      'Advance Tax Challan (ITNS 280)'
    ]
  },
  {
    id: 'PAYROLL',
    name: 'Payroll & HR Records',
    code: 'CAT-G',
    description: 'Monthly salary registers, EPF ECR challans, ESIC contribution, and Professional Tax.',
    subcategories: [
      'Monthly Salary Register & Wages Sheet',
      'EPFO ECR Electronic Challan Receipt',
      'ESIC Monthly Contribution Return',
      'Professional Tax (PTRC) Deduction Summary'
    ]
  },
  {
    id: 'OTHER_COMPLIANCE_RECORDS',
    name: 'Other Compliance Records',
    code: 'CAT-H',
    description: 'MCA annual returns, Board resolutions, DIR-3 KYC, notices, and statutory contracts.',
    subcategories: [
      'Board Resolutions & AGM Minutes',
      'MCA Statutory Form Filings (AOC-4, MGT-7)',
      'Government / Department Notices & Summons',
      'Material Commercial Contracts & Leases'
    ]
  },
  {
    id: 'PERSONAL_FINANCES',
    name: 'Personal & Individual Records',
    code: 'CAT-I',
    description: 'Form 16, Salary slips, 80C deductions, capital gains, and personal savings bank statements.',
    subcategories: [
      'Employer Form 16 / Salary Slips',
      'Savings Bank Account Statement',
      'Capital Gains Statement (Stocks/Mutual Funds)',
      'Section 80C / 80D Tax Deduction Proofs',
      'Home Loan Interest Certificate'
    ],
    applicableEntityTypes: ['INDIVIDUAL_SALARIED', 'PROPRIETORSHIP']
  }
];

export const SAMPLE_BUSINESS_RECORDS: BusinessRecordItem[] = [
  {
    id: 'rec_bank_hdfc_apr26_v2',
    businessId: 'biz_sharma_eng_01',
    name: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    category: 'BANK_RECORDS',
    subcategory: 'Primary Current Account Statement',
    period: RECORD_PERIODS[0],
    accountSource: 'HDFC Bank - Corporate Current',
    accountIdentifierMasked: 'XXXX 4821',
    format: 'PDF',
    fileSizeFormatted: '2.4 MB',
    sha256Hash: '9f83a214e912b76c810f3c52e840d21a99d6389f4172f31057e930113824fcc0',
    status: 'PROCESSED',
    version: 2,
    isCurrentVersion: true,
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-06T11:42:00Z',
    uploadedByUserName: 'Rajesh Sharma',
    uploadDate: '2026-05-06',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/bank_hdfc_v2.pdf',
    trustLevel: 'SYSTEM_EXTRACTED',
    extractedSummary: {
      transactionCount: 247,
      totalCredits: 1842500,
      totalDebits: 1691240,
      openingBalance: 420800,
      closingBalance: 572060,
      currency: 'INR'
    },
    tags: ['Authoritative User Record', 'Bank Statement', 'HDFC-4821', 'v2 Final'],
    notes: 'Updated statement re-uploaded to include end-of-month NEFT settlements.',
    auditTrailCount: 4
  },
  {
    id: 'rec_bank_hdfc_apr26_v1',
    businessId: 'biz_sharma_eng_01',
    name: 'HDFC_Current_Account_April2026_Partial.pdf',
    category: 'BANK_RECORDS',
    subcategory: 'Primary Current Account Statement',
    period: RECORD_PERIODS[0],
    accountSource: 'HDFC Bank - Corporate Current',
    accountIdentifierMasked: 'XXXX 4821',
    format: 'PDF',
    fileSizeFormatted: '1.9 MB',
    sha256Hash: '3b092147ea1198fbc1840924ea1082c401948ba98240f9241804bc49102830f1',
    status: 'SUPERSEDED',
    version: 1,
    isCurrentVersion: false,
    supersededById: 'rec_bank_hdfc_apr26_v2',
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-02T09:15:00Z',
    uploadedByUserName: 'Rajesh Sharma',
    uploadDate: '2026-05-02',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/bank_hdfc_v1.pdf',
    trustLevel: 'USER_PROVIDED',
    extractedSummary: {
      transactionCount: 215,
      totalCredits: 1650000,
      totalDebits: 1540000,
      currency: 'INR'
    },
    tags: ['Superseded Version', 'HDFC-4821', 'v1'],
    notes: 'Superseded by v2 on May 6, 2026. Preserved in immutable audit history.',
    auditTrailCount: 2
  },
  {
    id: 'rec_sales_apr26',
    businessId: 'biz_sharma_eng_01',
    name: 'Sales_Register_GST_April_2026_B2B.xlsx',
    category: 'SALES_RECORDS',
    subcategory: 'Monthly Sales Register (Excel/CSV)',
    period: RECORD_PERIODS[0],
    accountSource: 'Billing ERP / Tally Invoicing Module',
    format: 'XLSX',
    fileSizeFormatted: '840 KB',
    sha256Hash: '4a80bc23991204cf8a77192408bcf190248a10982309148bc10984029148bc19',
    status: 'PROCESSED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-04T14:20:00Z',
    uploadedByUserName: 'Vikram Patil (Finance)',
    uploadDate: '2026-05-04',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/sales_apr2026.xlsx',
    trustLevel: 'SYSTEM_EXTRACTED',
    extractedSummary: {
      invoiceCount: 42,
      totalInvoiceValue: 1887500,
      taxAmountDetected: 288135,
      currency: 'INR'
    },
    tags: ['Sales Register', 'April 2026', 'B2B 18% & 12%'],
    associatedComplianceCode: 'GST-GSTR1-M',
    auditTrailCount: 3
  },
  {
    id: 'rec_purchase_apr26',
    businessId: 'biz_sharma_eng_01',
    name: 'Purchase_Inward_Register_April_2026.xlsx',
    category: 'PURCHASE_RECORDS',
    subcategory: 'Purchase Register (Excel/CSV)',
    period: RECORD_PERIODS[0],
    accountSource: 'Inward Logistics & Vendor Invoicing Desk',
    format: 'XLSX',
    fileSizeFormatted: '620 KB',
    sha256Hash: 'e81048b291048bc291049182bc81049182049182bc81049182049182bc810491',
    status: 'PROCESSED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-05T10:10:00Z',
    uploadedByUserName: 'Vikram Patil (Finance)',
    uploadDate: '2026-05-05',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/purchases_apr2026.xlsx',
    trustLevel: 'RECONCILED',
    extractedSummary: {
      invoiceCount: 38,
      totalInvoiceValue: 1240000,
      itcAvailable: 189400,
      currency: 'INR'
    },
    tags: ['Purchase Register', 'Input Tax Credit', 'Vendor Verified'],
    associatedComplianceCode: 'GST-GSTR3B-M',
    auditTrailCount: 3
  },
  {
    id: 'rec_tally_apr26',
    businessId: 'biz_sharma_eng_01',
    name: 'TallyPrime_April_2026_TB_Daybook_Export.xml',
    category: 'ACCOUNTING_RECORDS',
    subcategory: 'Tally / TallyPrime XML Daybook Export',
    period: RECORD_PERIODS[0],
    accountSource: 'TallyPrime Release 4.1 Server',
    format: 'XML',
    fileSizeFormatted: '4.8 MB',
    sha256Hash: '7c9019248ab09182bc81049182049182bc81049182049182bc81049182049182',
    status: 'NEEDS_REVIEW',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-06T16:00:00Z',
    uploadedByUserName: 'Anita Deshmukh (Accountant)',
    uploadDate: '2026-05-06',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/tally_daybook.xml',
    trustLevel: 'CONFLICTING',
    extractedSummary: {
      transactionCount: 312,
      totalCredits: 1842500,
      totalDebits: 1736240,
      currency: 'INR'
    },
    tags: ['Tally XML', 'General Ledger', 'Discrepancy Flagged'],
    notes: 'Discrepancy detected: Tally shows ₹45,000 extra expense entry compared to Bank statement debits.',
    auditTrailCount: 4
  },
  {
    id: 'rec_payroll_apr26',
    businessId: 'biz_sharma_eng_01',
    name: 'Salary_Register_Staff_April_2026_Approved.xlsx',
    category: 'PAYROLL',
    subcategory: 'Monthly Salary Register & Wages Sheet',
    period: RECORD_PERIODS[0],
    accountSource: 'Keka / Internal HR Attendance Register',
    format: 'XLSX',
    fileSizeFormatted: '380 KB',
    sha256Hash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    status: 'RECONCILED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-03T11:00:00Z',
    uploadedByUserName: 'HR Operations',
    uploadDate: '2026-05-03',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/salary_apr2026.xlsx',
    trustLevel: 'VERIFIED_REVIEWED',
    extractedSummary: {
      transactionCount: 35,
      totalDebits: 585000,
      currency: 'INR'
    },
    tags: ['Salary Sheet', '35 Employees', 'EPF Deductions Validated'],
    associatedComplianceCode: 'PAY-EPF-M',
    auditTrailCount: 2
  },
  {
    id: 'rec_challan_tds_apr26',
    businessId: 'biz_sharma_eng_01',
    name: 'TDS_Challan_ITNS281_April_Paid_BSR0210048.pdf',
    category: 'TAX_RECORDS',
    subcategory: 'TDS Challan (ITNS 281) & Form 26AS',
    period: RECORD_PERIODS[0],
    accountSource: 'TIN-NSDL / Income Tax Portal e-Pay Tax',
    format: 'PDF',
    fileSizeFormatted: '410 KB',
    sha256Hash: 'bc81049182049182bc81049182049182bc81049182049182bc81049182049182',
    status: 'PROCESSED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: true,
    confirmationTimestamp: '2026-05-07T08:30:00Z',
    uploadedByUserName: 'Vikram Patil (Finance)',
    uploadDate: '2026-05-07',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/tds_challan_apr26.pdf',
    trustLevel: 'USER_PROVIDED',
    extractedSummary: {
      totalDebits: 28400,
      currency: 'INR'
    },
    tags: ['Challan ITNS 281', 'CIN: 02100482026050700192', 'Sec 194C/194J'],
    associatedComplianceCode: 'IT-TDS-PAY',
    auditTrailCount: 2
  },
  {
    id: 'rec_inv_sales_0091',
    businessId: 'biz_sharma_eng_01',
    name: 'Tax_Invoice_INV-2026-0091_Mahindra.pdf',
    category: 'SALES_RECORDS',
    subcategory: 'Individual Sales / Tax Invoice (PDF)',
    period: RECORD_PERIODS[0],
    accountSource: 'Zoho Books — Invoice PDF',
    format: 'PDF',
    fileSizeFormatted: '212 KB',
    sha256Hash: 'aa10bc2391048bc2910491829048bc8192048bc1910482910481bc2910481bc',
    status: 'PROCESSED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: false,
    uploadedByUserName: 'Vikram Patil (Finance)',
    uploadDate: '2026-05-04',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/inv_0091.pdf',
    trustLevel: 'SYSTEM_EXTRACTED',
    extractedSummary: { invoiceCount: 1, totalInvoiceValue: 885000, taxAmountDetected: 135000, currency: 'INR' },
    tags: ['Sales Invoice', 'B2B', 'Mahindra & Mahindra'],
    auditTrailCount: 1
  },
  {
    id: 'rec_inv_purchase_0412',
    businessId: 'biz_sharma_eng_01',
    name: 'Vendor_Bill_BILL-2026-0412_Jindal_Steel.pdf',
    category: 'PURCHASE_RECORDS',
    subcategory: 'Individual Purchase / Vendor Invoice (PDF)',
    period: RECORD_PERIODS[0],
    accountSource: 'Vendor invoice received by email',
    format: 'PDF',
    fileSizeFormatted: '188 KB',
    sha256Hash: 'bb20cd3491059cd3a10502930159cd9203159cd2a20593a20592cd3a20592cd',
    status: 'NEEDS_REVIEW',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: false,
    uploadedByUserName: 'Vikram Patil (Finance)',
    uploadDate: '2026-05-05',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/bill_0412.pdf',
    trustLevel: 'SYSTEM_EXTRACTED',
    extractedSummary: { invoiceCount: 1, totalInvoiceValue: 620000, itcAvailable: 99200, currency: 'INR' },
    tags: ['Purchase Invoice', 'Input Tax Credit', 'Needs field confirmation'],
    auditTrailCount: 1
  },
  {
    id: 'rec_bill_expense_power',
    businessId: 'biz_sharma_eng_01',
    name: 'MSEDCL_Electricity_Bill_April_2026.pdf',
    category: 'EXPENSE_RECORDS',
    subcategory: 'Utility / Expense Bill',
    period: RECORD_PERIODS[0],
    accountSource: 'MSEDCL — Chakan Plant',
    format: 'PDF',
    fileSizeFormatted: '96 KB',
    sha256Hash: 'cc30de4591061de4b20613a4126ade4a30614de3b30614de3b30614de3b3061',
    status: 'PROCESSED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: false,
    uploadedByUserName: 'Vikram Patil (Finance)',
    uploadDate: '2026-05-05',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/msedcl_apr26.pdf',
    trustLevel: 'SYSTEM_EXTRACTED',
    extractedSummary: { transactionCount: 1, totalDebits: 148500, currency: 'INR' },
    tags: ['Expense Bill', 'Electricity', 'Factory'],
    auditTrailCount: 1
  },
  {
    id: 'rec_notice_gst_asmt10',
    businessId: 'biz_sharma_eng_01',
    name: 'GST_Notice_ASMT-10_Scrutiny_March2026_Return.pdf',
    category: 'OTHER_COMPLIANCE_RECORDS',
    subcategory: 'Government Notice / Order',
    period: RECORD_PERIODS[0],
    accountSource: 'GST Portal — Notices and Orders',
    format: 'PDF',
    fileSizeFormatted: '340 KB',
    sha256Hash: 'dd40ef5691072ef5c30724b5237bef5b40725ef4c40725ef4c40725ef4c4072',
    status: 'PROCESSED',
    version: 1,
    isCurrentVersion: true,
    userConfirmedAccuracy: false,
    uploadedByUserName: 'Rajesh Sharma',
    uploadDate: '2026-05-06',
    storageRefKey: 's3://myca-records-vault/biz_sharma_eng_01/2026-04/gst_asmt10.pdf',
    trustLevel: 'SYSTEM_EXTRACTED',
    tags: ['Government Notice', 'ASMT-10', 'GST Scrutiny'],
    associatedComplianceCode: 'ASMT-10-REPLY',
    auditTrailCount: 1
  }
];

export const SAMPLE_RECORD_TRANSACTIONS: RecordTransaction[] = [
  {
    id: 'txn-001',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-05',
    description: 'NEFT CR-MAHINDRA & MAHINDRA AUTO-CMS4901829-INVOICE 1084',
    amount: 450000,
    type: 'CREDIT',
    category: 'Sales / Revenue',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'CMS4901829',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 2, Row 14 • UTR: HDFCN26040598102',
      traceabilityChain: [
        'Compliance outcome: GSTR-1 & GSTR-3B Taxable Outward Turnover',
        'Calculated base: ₹4,50,000 + ₹81,000 IGST',
        'Ledger Entry: Mahindra & Mahindra Auto OEM Client Payment',
        'Original record: HDFC Current Account Statement, April 2026, Page 2'
      ]
    },
    reconciliationStatus: 'MATCHED'
  },
  {
    id: 'txn-002',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-07',
    description: 'CHQ WDL - E-PAY TAX GOV IN - TDS CHALLAN ITNS 281 MARCH SEC 194C',
    amount: 48500,
    type: 'DEBIT',
    category: 'Tax payment',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'BSR0210048-CIN91024',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 3, Row 8 • Challan Ref: ITNS-281-20260407',
      traceabilityChain: [
        'Compliance outcome: Monthly TDS Deposit Compliance (Sec 200(1) IT Act)',
        'Calculated base: ₹48,500 deposited before statutory 7th April due date',
        'Ledger Entry: Central Board of Direct Taxes (CBDT) e-Pay Tax',
        'Original record: HDFC Current Account Statement, April 2026, Page 3'
      ]
    },
    reconciliationStatus: 'MATCHED'
  },
  {
    id: 'txn-003',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-12',
    description: 'RTGS DR-TATA STEEL LIMITED-RAW MATERIAL COILS-INWARD 8821',
    amount: 320000,
    type: 'DEBIT',
    category: 'Purchase',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'RTGS-HDFC-0019284',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 5, Row 2 • GSTIN: 27AAACT2727Q1ZW',
      traceabilityChain: [
        'Compliance outcome: GSTR-3B Input Tax Credit (Table 4A)',
        'Calculated base: ₹3,20,000 raw material supply with ₹57,600 ITC',
        'Ledger Entry: Tata Steel Inward Supply Bill TS-26-0412',
        'Original record: HDFC Current Account Statement, April 2026, Page 5'
      ]
    },
    reconciliationStatus: 'MATCHED'
  },
  {
    id: 'txn-004',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-15',
    description: 'NEFT DR-SALARY DISBURSEMENT-35 EMPLOYEES BATCH APR26',
    amount: 585000,
    type: 'DEBIT',
    category: 'Salary',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'SAL-APR26-BATCH01',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 6, Row 1 • CMS Salary File Ref: SF884190',
      traceabilityChain: [
        'Compliance outcome: EPFO ECR & ESIC Statutory Wage Base Computation',
        'Calculated base: ₹5,85,000 Net Staff Wages across 35 staff',
        'Ledger Entry: Salary Register Staff April 2026 Approved',
        'Original record: HDFC Current Account Statement, April 2026, Page 6'
      ]
    },
    reconciliationStatus: 'MATCHED'
  },
  {
    id: 'txn-005',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-18',
    description: 'UPI CR-9820194812@OKAXIS-ADVANCE DEPOSIT-CLIENT UNKNOWN',
    amount: 45000,
    type: 'CREDIT',
    category: 'Unknown / Needs Review',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'LOW',
    referenceNumber: 'UPI-26041890184',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 7, Row 19 • UPI Ref: 26041890184',
      traceabilityChain: [
        'Compliance outcome: Taxable Turnover vs Capital/Loan Assessment Pending',
        'Calculated base: ₹45,000 credit without matching Sales Invoice or Customer GSTIN',
        'Ledger Entry: Unidentified Direct Inflow',
        'Original record: HDFC Current Account Statement, April 2026, Page 7'
      ]
    },
    reconciliationStatus: 'NEEDS_REVIEW',
    notes: 'No matching sales invoice found in April Sales Register. Needs user reclassification.'
  },
  {
    id: 'txn-006',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-20',
    description: 'GST PMT-06 CHALLAN PAYMENT-CPIN 26042700184910-MAHAGST',
    amount: 98400,
    type: 'DEBIT',
    category: 'Tax payment',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'CPIN26042700184910',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 8, Row 3 • GST Portal Electronic Cash Ledger',
      traceabilityChain: [
        'Compliance outcome: Monthly GST Cash Payment (Sec 39 CGST Act)',
        'Calculated base: ₹98,400 CGST + SGST monthly liability settlement',
        'Ledger Entry: GST PMT-06 Challan Payment',
        'Original record: HDFC Current Account Statement, April 2026, Page 8'
      ]
    },
    reconciliationStatus: 'MATCHED'
  },
  {
    id: 'txn-007',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-24',
    description: 'DIRECT DEBIT-AMAZON WEB SERVICES INDIA-INV-AWS-26-04',
    amount: 24800,
    type: 'DEBIT',
    category: 'Expense',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'INV-AWS-26-04',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 9, Row 11 • Cloud Hosting Infrastructure',
      traceabilityChain: [
        'Compliance outcome: Business Operating Expense & RCM / OIDAR Tax deduction check',
        'Calculated base: ₹24,800 AWS India Pvt Ltd Cloud servers',
        'Ledger Entry: Server Infrastructure Hosting',
        'Original record: HDFC Current Account Statement, April 2026, Page 9'
      ]
    },
    reconciliationStatus: 'MATCHED'
  },
  {
    id: 'txn-008',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    date: '2026-04-28',
    description: 'NEFT CR-BAJAJ AUTO LTD-INVOICE INV-2026-0418 FINAL SETTLEMENT',
    amount: 1347500,
    type: 'CREDIT',
    category: 'Sales / Revenue',
    reclassificationStatus: 'ORIGINAL',
    confidenceScore: 'HIGH',
    referenceNumber: 'NEFT-BAJAJ-88190',
    sourceTraceability: {
      sourceName: 'HDFC Corporate Current (XXXX 4821)',
      recordDocumentName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      recordId: 'rec_bank_hdfc_apr26_v2',
      referenceDetail: 'Page 10, Row 5 • UTR: BAJAJN2604281920',
      traceabilityChain: [
        'Compliance outcome: GSTR-1 B2B Invoices Table 4A & GSTR-3B Table 3.1(a)',
        'Calculated base: ₹13,47,500 major OEM component delivery',
        'Ledger Entry: Invoice INV-2026-0418 (Bajaj Auto Limited)',
        'Original record: HDFC Current Account Statement, April 2026, Page 10'
      ]
    },
    reconciliationStatus: 'MATCHED'
  }
];

export const SAMPLE_RECONCILIATION_STREAMS: ReconciliationStream[] = [
  {
    id: 'recon-01',
    businessId: 'biz_sharma_eng_01',
    period: 'April 2026',
    streamType: 'BANK_VS_SALES',
    title: 'Bank Receipts vs. Sales Register',
    sourceA: {
      name: 'Bank Total Receipts (HDFC XXXX 4821)',
      recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      totalAmount: 1842500,
      count: 247
    },
    sourceB: {
      name: 'Sales Register Invoiced Total',
      recordName: 'Sales_Register_GST_April_2026_B2B.xlsx',
      totalAmount: 1887500,
      count: 42
    },
    varianceAmount: 45000,
    status: 'PARTIALLY_MATCHED',
    discrepancyNote: 'The available records contain a discrepancy that should be reviewed before relying on this information for compliance. An unallocated bank deposit of ₹45,000 on 18 April has no corresponding sales invoice in the sales register, or represents an unbilled client advance.',
    resolutionRecommendation: 'Verify whether the ₹45,000 inflow on April 18th is a customer advance (subject to GST on receipt voucher), a non-revenue loan, or belongs to an invoice billed in May.',
    lastComparedAt: '2026-05-07T14:10:00Z'
  },
  {
    id: 'recon-02',
    businessId: 'biz_sharma_eng_01',
    period: 'April 2026',
    streamType: 'SALES_VS_GST_REPORTED',
    title: 'Sales Register vs. GSTR-1 Outward Supplies',
    sourceA: {
      name: 'Sales Register Taxable Turnover',
      recordName: 'Sales_Register_GST_April_2026_B2B.xlsx',
      totalAmount: 1887500,
      count: 42
    },
    sourceB: {
      name: 'GSTR-1 Portal Draft / Auto-populated Table 4',
      recordName: 'GST Portal Return Registry',
      totalAmount: 1887500,
      count: 42
    },
    varianceAmount: 0,
    status: 'MATCHED',
    discrepancyNote: 'All 42 B2B invoices generated in the billing system match GSTR-1 outward filing records with zero variance.',
    resolutionRecommendation: 'Ready to proceed to GSTR-1 filing workflow.',
    lastComparedAt: '2026-05-07T14:10:00Z'
  },
  {
    id: 'recon-03',
    businessId: 'biz_sharma_eng_01',
    period: 'April 2026',
    streamType: 'PURCHASE_VS_GST_ITC',
    title: 'Purchase Register vs. GSTR-2B Available ITC',
    sourceA: {
      name: 'Purchase Register ITC Claim',
      recordName: 'Purchase_Inward_Register_April_2026.xlsx',
      totalAmount: 189400,
      count: 38
    },
    sourceB: {
      name: 'GSTR-2B System-Generated ITC',
      recordName: 'GSTN Portal 2B Statement (April 2026)',
      totalAmount: 189400,
      count: 38
    },
    varianceAmount: 0,
    status: 'MATCHED',
    discrepancyNote: '100% of vendor invoices are properly reflected in GSTR-2B with matching GSTINs and eligible ITC tags.',
    resolutionRecommendation: 'Eligible ITC can be credited directly to GSTR-3B Table 4(A)(5).',
    lastComparedAt: '2026-05-07T14:10:00Z'
  },
  {
    id: 'recon-04',
    businessId: 'biz_sharma_eng_01',
    period: 'April 2026',
    streamType: 'TALLY_VS_BANK',
    title: 'Tally Daybook Debits vs. Bank Statement Debits',
    sourceA: {
      name: 'Tally Daybook Payment Vouchers',
      recordName: 'TallyPrime_April_2026_TB_Daybook_Export.xml',
      totalAmount: 1736240,
      count: 312
    },
    sourceB: {
      name: 'Bank Actual Outflows (HDFC XXXX 4821)',
      recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
      totalAmount: 1691240,
      count: 247
    },
    varianceAmount: 45000,
    status: 'CONFLICT',
    discrepancyNote: 'The available records contain a discrepancy that should be reviewed before relying on this information for compliance. Tally contains ₹45,000 in recorded payment vouchers that have not yet cleared the corporate bank account (unpresented cheques or duplicate entries).',
    resolutionRecommendation: 'Inspect Bank Reconciliation Statement (BRS) in Tally to mark unpresented cheques or remove duplicate ledger entries.',
    lastComparedAt: '2026-05-07T14:10:00Z'
  },
  {
    id: 'recon-05',
    businessId: 'biz_sharma_eng_01',
    period: 'April 2026',
    streamType: 'TDS_VS_INCOME',
    title: 'TDS Withholding vs. Form 26AS / AIS Inward Credits',
    sourceA: {
      name: 'Contractor TDS Deductions (Books)',
      recordName: 'TDS_Challan_ITNS281_April_Paid_BSR0210048.pdf',
      totalAmount: 28400,
      count: 6
    },
    sourceB: {
      name: 'TRACES Portal Challan Status Inquiry',
      recordName: 'CBDT Electronic ITNS 281 Ledger',
      totalAmount: 28400,
      count: 6
    },
    varianceAmount: 0,
    status: 'MATCHED',
    discrepancyNote: 'Challan amount matches contractor TDS provisions under Section 194C and Section 194J.',
    resolutionRecommendation: 'Challan is fully reconciled and ready for quarterly Form 26Q return filing.',
    lastComparedAt: '2026-05-07T14:10:00Z'
  },
  {
    id: 'recon-06',
    businessId: 'biz_sharma_eng_01',
    period: 'April 2026',
    streamType: 'PROFILE_VS_RECORDS',
    title: 'Business Profile Turnover vs. Uploaded Accounting Records',
    sourceA: {
      name: 'Turnover Declared in Business Profile',
      recordName: 'Registered Business Profile',
      totalAmount: 5000000, // ₹50 Lakhs
      count: 1
    },
    sourceB: {
      name: 'Annualized Turnover from Accounting Records',
      recordName: 'TallyPrime & Invoicing Records',
      totalAmount: 6240000, // ₹62.4 Lakhs
      count: 42
    },
    varianceAmount: 1240000,
    status: 'CONFLICT',
    discrepancyNote: 'Your profile information differs from available records. Business profile lists annual turnover at ₹50 Lakhs, while uploaded monthly records indicate annualized revenue exceeding ₹62.4 Lakhs. This may affect statutory thresholds such as Tax Audit applicability under Sec 44AB or E-invoicing mandates.',
    resolutionRecommendation: 'Update your Business Profile turnover bracket to ensure MyCA correctly triggers the required statutory obligations.',
    lastComparedAt: '2026-05-07T14:10:00Z'
  }
];

export const INITIAL_SCHEDULE_CONFIG: RecordScheduleConfig = {
  preferredFrequency: 'MONTHLY',
  customDayOfMonth: 5,
  nextCollectionWindowStart: '2026-05-01',
  nextCollectionWindowEnd: '2026-05-07',
  periodCoveredLabel: 'April 2026',
  remindersEnabled: {
    inApp: true,
    email: true,
    whatsapp: true,
    push: false
  },
  disclaimer: 'Your record upload schedule is monthly. This helps MyCA keep your records current; statutory compliance deadlines may be different.'
};

export const SAMPLE_AUDIT_EVENTS: RecordAuditEvent[] = [
  {
    id: 'audit-001',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v1',
    recordName: 'HDFC_Current_Account_April2026_Partial.pdf',
    timestamp: '2026-05-02T09:15:22Z',
    eventType: 'RECORD_UPLOADED',
    userFullName: 'Rajesh Sharma',
    details: 'Uploaded HDFC Current Account statement covering period 01 Apr 2026 – 28 Apr 2026.',
    metadataHash: '3b092147ea1198fbc1840924ea1082c401948ba98240f9241804bc49102830f1',
    versionNumber: 1
  },
  {
    id: 'audit-002',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v1',
    recordName: 'HDFC_Current_Account_April2026_Partial.pdf',
    timestamp: '2026-05-02T09:16:05Z',
    eventType: 'USER_ACCURACY_CONFIRMED',
    userFullName: 'Rajesh Sharma',
    details: 'User checked accuracy declaration: "I confirm that the information provided is accurate to the best of my knowledge."',
    versionNumber: 1
  },
  {
    id: 'audit-003',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_sales_apr26',
    recordName: 'Sales_Register_GST_April_2026_B2B.xlsx',
    timestamp: '2026-05-04T14:20:10Z',
    eventType: 'EXTRACTION_COMPLETED',
    userFullName: 'System Extractor (V2)',
    details: 'Extracted 42 tax invoices; detected ₹18,87,500 total value and ₹2,88,135 GST output.',
    metadataHash: '4a80bc23991204cf8a77192408bcf190248a10982309148bc10984029148bc19',
    versionNumber: 1
  },
  {
    id: 'audit-004',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_bank_hdfc_apr26_v2',
    recordName: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
    timestamp: '2026-05-06T11:42:00Z',
    eventType: 'NEW_VERSION_SUPERSEDED',
    userFullName: 'Rajesh Sharma',
    details: 'New statement uploaded covering full month up to 30 Apr 2026. Version 1 marked as Superseded.',
    metadataHash: '9f83a214e912b76c810f3c52e840d21a99d6389f4172f31057e930113824fcc0',
    versionNumber: 2
  },
  {
    id: 'audit-005',
    businessId: 'biz_sharma_eng_01',
    recordId: 'rec_tally_apr26',
    recordName: 'TallyPrime_April_2026_TB_Daybook_Export.xml',
    timestamp: '2026-05-07T14:10:00Z',
    eventType: 'DISCREPANCY_FLAGGED',
    userFullName: 'Reconciliation Engine',
    details: 'Variance detected: Bank receipts ₹18,42,500 vs Sales register ₹18,87,500 (Delta: ₹45,000). Flagged for review.',
    versionNumber: 1
  }
];

export const EXPECTED_PERIOD_CHECKLIST = [
  {
    category: 'BANK_RECORDS',
    name: 'HDFC Bank Current Account Statement (April 2026)',
    status: 'RECEIVED',
    recordId: 'rec_bank_hdfc_apr26_v2',
    isMandatory: true
  },
  {
    category: 'SALES_RECORDS',
    name: 'April 2026 B2B Sales Register',
    status: 'RECEIVED',
    recordId: 'rec_sales_apr26',
    isMandatory: true
  },
  {
    category: 'PURCHASE_RECORDS',
    name: 'April 2026 Purchase Inward Register',
    status: 'RECEIVED',
    recordId: 'rec_purchase_apr26',
    isMandatory: true
  },
  {
    category: 'PAYROLL',
    name: 'April 2026 Staff Salary Register',
    status: 'RECEIVED',
    recordId: 'rec_payroll_apr26',
    isMandatory: true
  },
  {
    category: 'ACCOUNTING_RECORDS',
    name: 'TallyPrime Daybook / Trial Balance Export',
    status: 'NEEDS_REVIEW',
    recordId: 'rec_tally_apr26',
    isMandatory: true
  },
  {
    category: 'TAX_RECORDS',
    name: 'April TDS Deposit Challan (ITNS 281)',
    status: 'RECEIVED',
    recordId: 'rec_challan_tds_apr26',
    isMandatory: true
  },
  {
    category: 'TAX_RECORDS',
    name: 'GSTR-3B Payment Challan / Cash Ledger Entry',
    status: 'MISSING',
    isMandatory: true,
    prompt: 'Upload PMT-06 challan to reconcile final GST cash balance.'
  },
  {
    category: 'EXPENSE_RECORDS',
    name: 'April Rent & Office Lease Receipts',
    status: 'MISSING',
    isMandatory: false,
    prompt: 'Upload landlord rent receipt with PAN for TDS Sec 194I reconciliation.'
  }
];
