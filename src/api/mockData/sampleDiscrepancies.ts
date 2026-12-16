import { ReconciliationDiscrepancy } from '../../types';

const BIZ = 'biz_sharma_eng_01';
const P = { periodCode: '2026-04', periodLabel: 'April 2026' };
const BANK = 'HDFC_Current_Account_April2026_Statement_v2.pdf';
const SALES_REG = 'Sales_Register_GST_April_2026_B2B.xlsx';
const TALLY = 'TallyPrime_April_2026_TB_Daybook_Export.xml';
const PURCHASE_REG = 'Purchase_Inward_Register_April_2026.xlsx';
const PAYROLL = 'Salary_Register_Staff_April_2026_Approved.xlsx';

export const SAMPLE_DISCREPANCIES: ReconciliationDiscrepancy[] = [
  {
    id: 'disc_bank_unbilled_receipt',
    businessId: BIZ, streamId: 'recon-01', ...P, date: '2026-04-18',
    status: 'MISSING',
    title: 'Bank receipt with no matching sales invoice',
    whatConflicts: 'A ₹45,000 credit on 18 April appears in the bank statement, but no invoice or receipt voucher for that amount exists in the sales register.',
    values: [
      { sourceType: 'BANK', sourceLabel: 'HDFC Current XXXX 4821', displayValue: '₹45,000 credited', amount: 45000, reference: { recordId: 'rec_bank_hdfc_apr26_v2', recordName: BANK, page: 7, row: 18, locator: 'NEFT credit, 18 Apr' } },
      { sourceType: 'SALES', sourceLabel: 'Sales Register (April 2026)', displayValue: 'No matching invoice found', reference: { recordId: 'rec_sales_apr26', recordName: SALES_REG, locator: 'Searched all 42 invoices for ₹45,000 / same party' } }
    ],
    amount: 45000,
    suggestedAction: 'Confirm what this receipt is. A customer advance is liable to GST on receipt (a receipt voucher is needed); a loan or refund is not sales; an invoice raised in May belongs to the next period.',
    relatedComplianceIds: ['cmp_gstr1_current', 'cmp_gstr3b_current'],
    relatedRecordIds: ['rec_bank_hdfc_apr26_v2', 'rec_sales_apr26']
  },
  {
    id: 'disc_tally_extra_payments',
    businessId: BIZ, streamId: 'recon-04', ...P,
    status: 'CONFLICT',
    title: 'Tally payments exceed bank debits',
    whatConflicts: 'Tally records ₹45,000 more in payment vouchers than the bank statement shows leaving the account.',
    values: [
      { sourceType: 'ACCOUNTING_SOFTWARE', sourceLabel: 'TallyPrime Daybook', displayValue: '₹17,36,240 in payment vouchers', amount: 1736240, reference: { recordId: 'rec_tally_apr26', recordName: TALLY, locator: 'Daybook summary, payments' } },
      { sourceType: 'BANK', sourceLabel: 'HDFC Current XXXX 4821', displayValue: '₹16,91,240 debited', amount: 1691240, reference: { recordId: 'rec_bank_hdfc_apr26_v2', recordName: BANK, page: 12, locator: 'Statement summary' } }
    ],
    amount: 45000,
    suggestedAction: 'Open the Bank Reconciliation Statement in Tally. The gap is either cheques issued but not yet presented, or a duplicate payment voucher. Correct it in Tally, then re-import — MyCA will not pick a side for you.',
    relatedComplianceIds: ['cmp_gstr3b_current', 'cmp_tds_challan_current'],
    relatedRecordIds: ['rec_tally_apr26', 'rec_bank_hdfc_apr26_v2']
  },
  {
    id: 'disc_sales_dup_invoice',
    businessId: BIZ, streamId: 'recon-02', ...P, date: '2026-04-22',
    status: 'DUPLICATE',
    title: 'Same invoice appears twice in the sales register',
    whatConflicts: 'Invoice SR/0412 (₹1,18,000, 22 April) is listed on row 31 and again on row 37 with identical amount and customer.',
    values: [
      { sourceType: 'SALES', sourceLabel: 'Sales Register — first entry', displayValue: 'SR/0412 · ₹1,18,000', amount: 118000, reference: { recordId: 'rec_sales_apr26', recordName: SALES_REG, row: 31, cell: 'A31' } },
      { sourceType: 'SALES', sourceLabel: 'Sales Register — second entry', displayValue: 'SR/0412 · ₹1,18,000', amount: 118000, reference: { recordId: 'rec_sales_apr26', recordName: SALES_REG, row: 37, cell: 'A37' } }
    ],
    amount: 118000,
    suggestedAction: 'If this is a repeat entry, remove one in the billing system and re-export. If two separate supplies share a number, one needs a corrected invoice number — GSTR-1 must not report the same invoice twice.',
    relatedComplianceIds: ['cmp_gstr1_current', 'cmp_gstr3b_current'],
    relatedRecordIds: ['rec_sales_apr26']
  },
  {
    id: 'disc_invoice_tax_conflict',
    businessId: BIZ, streamId: 'recon-02', ...P, date: '2026-04-12',
    status: 'CONFLICT',
    title: 'Invoice INV-2026-0091: tax differs between the invoice and Zoho Books',
    whatConflicts: 'The invoice PDF shows IGST of ₹1,35,000 (18% of ₹7,50,000). Zoho Books holds ₹1,59,300 — 18% of the ₹8,85,000 total, which looks like tax calculated on the tax-inclusive amount.',
    values: [
      { sourceType: 'INVOICE', sourceLabel: 'Invoice PDF (extracted, confidence 71%)', displayValue: '₹1,35,000 IGST', amount: 135000, reference: { recordId: 'rec_inv_sales_0091', recordName: 'Tax_Invoice_INV-2026-0091_Mahindra.pdf', page: 1, locator: 'Tax summary — partly blurred' } },
      { sourceType: 'ACCOUNTING_SOFTWARE', sourceLabel: 'Zoho Books', displayValue: '₹1,59,300 tax', amount: 159300, reference: { sourceSystem: 'Zoho Books', locator: 'Invoice INV-2026-0091, API ID zh_inv_9981240' } }
    ],
    amount: 24300,
    suggestedAction: 'First confirm the tax figure on the invoice itself (the scan is blurred). If ₹1,35,000 is right, correct the invoice in Zoho Books and re-sync; if a revised invoice is needed, that is a professional call.',
    relatedComplianceIds: ['cmp_gstr1_current', 'cmp_gstr3b_current'],
    relatedRecordIds: ['rec_inv_sales_0091']
  },
  {
    id: 'disc_itc_gstr2b_variance',
    businessId: BIZ, streamId: 'recon-03', ...P, date: '2026-04-08',
    status: 'PARTIALLY_MATCHED',
    title: 'Vendor bill ITC higher than GSTR-2B',
    whatConflicts: 'BILL-2026-0412 (Jindal Steel) carries ITC of ₹1,11,600 in Zoho Books, but GSTR-2B and the invoice PDF support only ₹99,200.',
    values: [
      { sourceType: 'ACCOUNTING_SOFTWARE', sourceLabel: 'Zoho Books bill', displayValue: '₹1,11,600 ITC', amount: 111600, reference: { sourceSystem: 'Zoho Books', locator: 'Bill BILL-2026-0412, API ID zh_bill_331902' } },
      { sourceType: 'GST', sourceLabel: 'GSTR-2B (April 2026)', displayValue: '₹99,200 ITC', amount: 99200, reference: { sourceSystem: 'GST Portal', locator: 'GSTR-2B, B2B supplies, Jindal Steel' } },
      { sourceType: 'INVOICE', sourceLabel: 'Vendor invoice PDF (confidence 74%)', displayValue: '₹99,200 GST charged', amount: 99200, reference: { recordId: 'rec_inv_purchase_0412', recordName: 'Vendor_Bill_BILL-2026-0412_Jindal_Steel.pdf', page: 1 } }
    ],
    amount: 12400,
    suggestedAction: 'Claim only the ITC the invoice and GSTR-2B support unless the vendor corrects their filing. Correct the bill in Zoho Books; do not claim the difference until it appears in GSTR-2B.',
    relatedComplianceIds: ['cmp_gstr3b_current', 'cmp_asmt10_notice'],
    relatedRecordIds: ['rec_inv_purchase_0412', 'rec_purchase_apr26']
  },
  {
    id: 'disc_itc_vendor_not_in_2b',
    businessId: BIZ, streamId: 'recon-03', ...P, date: '2026-04-27',
    status: 'NEEDS_REVIEW',
    title: 'Purchase invoice missing from GSTR-2B',
    whatConflicts: 'Bharat Alloys invoice BA/2026/771 (₹62,000, tax ₹11,160) is in the purchase register with ITC claimed, but does not appear in GSTR-2B — the vendor may not have filed.',
    values: [
      { sourceType: 'PURCHASE', sourceLabel: 'Purchase Register', displayValue: '₹11,160 ITC claimed', amount: 11160, reference: { recordId: 'rec_purchase_apr26', recordName: PURCHASE_REG, row: 29, cell: 'K29' } },
      { sourceType: 'GST', sourceLabel: 'GSTR-2B (April 2026)', displayValue: 'Not reflected', reference: { sourceSystem: 'GST Portal', locator: 'Searched by vendor GSTIN and invoice number' } }
    ],
    amount: 11160,
    suggestedAction: 'Ask the vendor whether they filed their GSTR-1 for April. ITC generally cannot be claimed until it shows in GSTR-2B.',
    relatedComplianceIds: ['cmp_gstr3b_current'],
    relatedRecordIds: ['rec_purchase_apr26']
  },
  {
    id: 'disc_tds_missing_deduction',
    businessId: BIZ, streamId: 'recon-05', ...P, date: '2026-04-05',
    status: 'MISSING',
    title: 'Contractor payment with no TDS entry',
    whatConflicts: 'A ₹1,80,000 payment to Precision Tooling Co (5 April) has no TDS deduction in the books, though TDS under Section 194C may apply.',
    values: [
      { sourceType: 'BANK', sourceLabel: 'HDFC Current XXXX 4821', displayValue: '₹1,80,000 paid', amount: 180000, reference: { recordId: 'rec_bank_hdfc_apr26_v2', recordName: BANK, page: 3, row: 9, locator: 'RTGS debit, 5 Apr' } },
      { sourceType: 'TDS', sourceLabel: 'TDS deduction register', displayValue: 'No deduction recorded', reference: { locator: 'Searched by party name and amount' } }
    ],
    amount: 180000,
    suggestedAction: 'Check whether TDS applies to this payment (nature of work, PAN, threshold). If it did apply and was not deducted, the treatment is a professional decision.',
    relatedComplianceIds: ['cmp_tds_challan_current'],
    relatedRecordIds: ['rec_bank_hdfc_apr26_v2']
  },
  {
    id: 'disc_payroll_epf_variance',
    businessId: BIZ, ...P,
    status: 'PARTIALLY_MATCHED',
    title: 'EPF contribution: salary register vs ECR draft',
    whatConflicts: 'The approved salary register gives employee EPF of ₹70,200; the draft ECR file totals ₹68,900. One employee\'s revised wage appears missing from the ECR.',
    values: [
      { sourceType: 'PAYROLL', sourceLabel: 'Salary Register (approved)', displayValue: '₹70,200 employee EPF', amount: 70200, reference: { recordId: 'rec_payroll_apr26', recordName: PAYROLL, row: 38, cell: 'H38' } },
      { sourceType: 'USER_ENTERED', sourceLabel: 'ECR draft (entered by HR)', displayValue: '₹68,900 employee EPF', amount: 68900, reference: { locator: 'ECR draft upload, employee total line' } }
    ],
    amount: 1300,
    suggestedAction: 'Find the employee whose revised wage is missing from the ECR and correct it before generating the final challan.',
    relatedComplianceIds: ['cmp_pf_ecr_current', 'cmp_esic_current'],
    relatedRecordIds: ['rec_payroll_apr26']
  },
  {
    id: 'disc_profile_turnover',
    businessId: BIZ, streamId: 'recon-06', ...P,
    status: 'NEEDS_REVIEW',
    title: 'Declared turnover lower than turnover in records',
    whatConflicts: 'Your Business Profile declares turnover of ₹50 lakh; records annualise to about ₹62.4 lakh. This can change which thresholds apply to you.',
    values: [
      { sourceType: 'USER_ENTERED', sourceLabel: 'Business Profile', displayValue: '₹50,00,000 declared', amount: 5000000, reference: { locator: 'Business Profile → Financial' } },
      { sourceType: 'ACCOUNTING_SOFTWARE', sourceLabel: 'Accounting records (annualised)', displayValue: '₹62,40,000', amount: 6240000, reference: { recordId: 'rec_tally_apr26', recordName: TALLY, locator: 'Annualised from April vouchers' } }
    ],
    amount: 1240000,
    suggestedAction: 'Review the turnover in your Business Profile. Thresholds such as tax audit and e-invoicing depend on it.',
    relatedComplianceIds: ['cmp_gstr1_current'],
    relatedRecordIds: ['rec_tally_apr26']
  },
  {
    id: 'disc_notice_itc_difference',
    businessId: BIZ, streamId: 'recon-03', periodCode: '2025-03', periodLabel: 'March 2025', date: '2025-04-24',
    status: 'CONFLICT',
    title: 'ASMT-10 notice: ITC difference stated by the officer vs your books',
    whatConflicts: 'The GST notice says ITC claimed in March 2025 exceeds GSTR-2B by ₹42,600. Your accounting data and purchase register each show a different difference.',
    values: [
      { sourceType: 'GOVERNMENT_NOTICE', sourceLabel: 'GST notice ASMT-10 (24 Apr 2025)', displayValue: '₹42,600 excess ITC alleged', amount: 42600, reference: { sourceSystem: 'GST Portal', recordName: 'GST_Notice_ASMT10_March2025.pdf', page: 2, locator: 'Para 2, ITC table' } },
      { sourceType: 'ACCOUNTING_SOFTWARE', sourceLabel: 'Zoho Books (March 2025)', displayValue: '₹38,100 difference vs GSTR-2B', amount: 38100, reference: { sourceSystem: 'Zoho Books', locator: 'ITC booked ₹1,08,200 less GSTR-2B eligible ₹70,100' } },
      { sourceType: 'PURCHASE', sourceLabel: 'Purchase Register (March 2025)', displayValue: '₹28,900 vendor-wise mismatch', amount: 28900, reference: { recordName: 'Purchase_Inward_Register_March_2025.xlsx', row: 61, locator: 'Vendor mismatch summary' } }
    ],
    amount: 42600,
    suggestedAction: 'Do not adjust any figure to match the notice. Compare the three differences vendor by vendor, note which vendors explain the gap, and share this comparison with a professional before replying.',
    relatedComplianceIds: ['cmp_asmt10_notice'],
    relatedRecordIds: []
  },
  {
    id: 'disc_sales_vs_gstr1_matched',
    businessId: BIZ, streamId: 'recon-02', ...P,
    status: 'MATCHED',
    title: 'Sales register agrees with GSTR-1 auto-populated data',
    whatConflicts: 'No conflict. 42 invoices totalling ₹18,87,500 agree between the sales register and GSTR-1 Table 4.',
    values: [
      { sourceType: 'SALES', sourceLabel: 'Sales Register', displayValue: '₹18,87,500 · 42 invoices', amount: 1887500, reference: { recordId: 'rec_sales_apr26', recordName: SALES_REG, row: 45 } },
      { sourceType: 'GST', sourceLabel: 'GSTR-1 auto-populated', displayValue: '₹18,87,500 · 42 invoices', amount: 1887500, reference: { sourceSystem: 'GST Portal', locator: 'GSTR-1, Table 4' } }
    ],
    suggestedAction: 'None needed.',
    relatedComplianceIds: ['cmp_gstr1_current'],
    relatedRecordIds: ['rec_sales_apr26']
  },
  {
    id: 'disc_tds_challan_matched',
    businessId: BIZ, streamId: 'recon-05', ...P,
    status: 'MATCHED',
    title: 'TDS challan agrees with TRACES status',
    whatConflicts: 'No conflict. The ₹28,400 challan matches the challan status on the tax portal.',
    values: [
      { sourceType: 'TDS', sourceLabel: 'TDS challan (ITNS 281)', displayValue: '₹28,400', amount: 28400, reference: { recordId: 'rec_challan_tds_apr26', recordName: 'TDS_Challan_ITNS281_April_Paid_BSR0210048.pdf', page: 1 } },
      { sourceType: 'TDS', sourceLabel: 'Tax portal challan status', displayValue: '₹28,400', amount: 28400, reference: { sourceSystem: 'Income Tax Portal', locator: 'Challan status inquiry' } }
    ],
    suggestedAction: 'None needed.',
    relatedComplianceIds: ['cmp_tds_challan_current'],
    relatedRecordIds: ['rec_challan_tds_apr26']
  }
];
