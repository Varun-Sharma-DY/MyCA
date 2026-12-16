import { ExtractedField, ExtractedFieldStatus, FieldImportance, RecordIntelligence, SourceReference } from '../../types';

interface FieldOpts {
  numeric?: number;
  confidence: number;
  importance?: FieldImportance;
  status: ExtractedFieldStatus;
  ref: Omit<SourceReference, 'recordId' | 'recordName'>;
  confirmedBy?: string;
  confirmedAt?: string;
}

const NAMES: Record<string, string> = {
  rec_bank_hdfc_apr26_v2: 'HDFC_Current_Account_April2026_Statement_v2.pdf',
  rec_sales_apr26: 'Sales_Register_GST_April_2026_B2B.xlsx',
  rec_purchase_apr26: 'Purchase_Inward_Register_April_2026.xlsx',
  rec_tally_apr26: 'TallyPrime_April_2026_TB_Daybook_Export.xml',
  rec_payroll_apr26: 'Salary_Register_Staff_April_2026_Approved.xlsx',
  rec_challan_tds_apr26: 'TDS_Challan_ITNS281_April_Paid_BSR0210048.pdf',
  rec_inv_sales_0091: 'Tax_Invoice_INV-2026-0091_Mahindra.pdf',
  rec_inv_purchase_0412: 'Vendor_Bill_BILL-2026-0412_Jindal_Steel.pdf',
  rec_bill_expense_power: 'MSEDCL_Electricity_Bill_April_2026.pdf',
  rec_notice_gst_asmt10: 'GST_Notice_ASMT-10_Scrutiny_March2026_Return.pdf'
};

const field = (recordId: string, key: string, label: string, value: string, o: FieldOpts): ExtractedField => ({
  id: `${recordId}:${key}`,
  recordId,
  fieldKey: key,
  label,
  value,
  numericValue: o.numeric,
  confidence: o.confidence,
  importance: o.importance ?? 'STANDARD',
  status: o.status,
  reference: { recordId, recordName: NAMES[recordId], ...o.ref },
  confirmedBy: o.confirmedBy,
  confirmedAt: o.confirmedAt
});

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const FIN = 'Vikram Patil (Finance)';

export const SAMPLE_RECORD_INTELLIGENCE: RecordIntelligence[] = [
  {
    recordId: 'rec_bank_hdfc_apr26_v2',
    kind: 'BANK_STATEMENT',
    extractedAt: '2026-05-06T11:40:00Z',
    extractionMethod: 'Statement parser (PDF text layer)',
    metadata: [
      { label: 'Bank', value: 'HDFC Bank' },
      { label: 'Account', value: 'Corporate Current — XXXX 4821' },
      { label: 'Statement period', value: '01 Apr 2026 – 30 Apr 2026' },
      { label: 'Version', value: 'v2 (supersedes partial v1)' }
    ],
    fields: [
      field('rec_bank_hdfc_apr26_v2', 'opening_balance', 'Opening balance', inr(420800), { numeric: 420800, confidence: 0.99, status: 'AUTO_ACCEPTED', ref: { page: 1, locator: 'Summary box' } }),
      field('rec_bank_hdfc_apr26_v2', 'total_credits', 'Total credits', inr(1842500), { numeric: 1842500, confidence: 0.98, status: 'CONFIRMED', importance: 'CRITICAL', confirmedBy: 'Rajesh Sharma', confirmedAt: '2026-05-06T11:42:00Z', ref: { page: 12, locator: 'Statement summary' } }),
      field('rec_bank_hdfc_apr26_v2', 'total_debits', 'Total debits', inr(1691240), { numeric: 1691240, confidence: 0.98, status: 'CONFIRMED', importance: 'CRITICAL', confirmedBy: 'Rajesh Sharma', confirmedAt: '2026-05-06T11:42:00Z', ref: { page: 12, locator: 'Statement summary' } }),
      field('rec_bank_hdfc_apr26_v2', 'closing_balance', 'Closing balance', inr(572060), { numeric: 572060, confidence: 0.99, status: 'AUTO_ACCEPTED', ref: { page: 12, locator: 'Summary box' } })
    ]
  },
  {
    recordId: 'rec_sales_apr26',
    kind: 'REGISTER',
    extractedAt: '2026-05-04T14:15:00Z',
    extractionMethod: 'Spreadsheet column mapping',
    metadata: [
      { label: 'Register', value: 'Monthly B2B sales register' },
      { label: 'Source system', value: 'Billing ERP / Tally Invoicing Module' },
      { label: 'Invoices', value: '42' },
      { label: 'Tax period', value: 'April 2026' }
    ],
    fields: [
      field('rec_sales_apr26', 'invoice_count', 'Number of invoices', '42', { numeric: 42, confidence: 0.99, status: 'AUTO_ACCEPTED', ref: { row: 45, cell: 'A45' } }),
      field('rec_sales_apr26', 'total_invoice_value', 'Total invoice value', inr(1887500), { numeric: 1887500, confidence: 0.96, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: FIN, confirmedAt: '2026-05-04T14:20:00Z', ref: { row: 45, cell: 'H45', locator: 'Sheet "Register", Grand total' } }),
      field('rec_sales_apr26', 'taxable_value', 'Total taxable value', inr(1599365), { numeric: 1599365, confidence: 0.91, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { row: 45, cell: 'F45', locator: 'Derived: invoice value less tax column' } }),
      field('rec_sales_apr26', 'tax_amount', 'Total output tax (CGST+SGST+IGST)', inr(288135), { numeric: 288135, confidence: 0.94, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: FIN, confirmedAt: '2026-05-04T14:20:00Z', ref: { row: 45, cell: 'I45' } })
    ]
  },
  {
    recordId: 'rec_purchase_apr26',
    kind: 'REGISTER',
    extractedAt: '2026-05-05T10:05:00Z',
    extractionMethod: 'Spreadsheet column mapping',
    metadata: [
      { label: 'Register', value: 'Purchase inward register' },
      { label: 'Invoices', value: '38' },
      { label: 'Tax period', value: 'April 2026' }
    ],
    fields: [
      field('rec_purchase_apr26', 'total_invoice_value', 'Total purchase value', inr(1240000), { numeric: 1240000, confidence: 0.97, status: 'AUTO_ACCEPTED', ref: { row: 41, cell: 'G41' } }),
      field('rec_purchase_apr26', 'itc_available', 'Input tax credit claimed', inr(189400), { numeric: 189400, confidence: 0.95, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: FIN, confirmedAt: '2026-05-05T10:10:00Z', ref: { row: 41, cell: 'K41' } })
    ]
  },
  {
    recordId: 'rec_tally_apr26',
    kind: 'ACCOUNTING_EXPORT',
    extractedAt: '2026-05-06T15:55:00Z',
    extractionMethod: 'Tally XML voucher parser',
    metadata: [
      { label: 'Source system', value: 'TallyPrime Release 4.1' },
      { label: 'Export', value: 'Daybook + Trial Balance' },
      { label: 'Vouchers', value: '312' }
    ],
    fields: [
      field('rec_tally_apr26', 'total_credits', 'Total credit vouchers', inr(1842500), { numeric: 1842500, confidence: 0.97, status: 'AUTO_ACCEPTED', ref: { locator: 'Daybook summary, receipts' } }),
      field('rec_tally_apr26', 'total_debits', 'Total payment vouchers', inr(1736240), { numeric: 1736240, confidence: 0.88, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { locator: 'Daybook summary, payments' } })
    ]
  },
  {
    recordId: 'rec_payroll_apr26',
    kind: 'PAYROLL_DOCUMENT',
    extractedAt: '2026-05-03T10:55:00Z',
    extractionMethod: 'Spreadsheet column mapping',
    metadata: [
      { label: 'Register', value: 'Monthly salary register' },
      { label: 'Employees', value: '35' },
      { label: 'Wage month', value: 'April 2026' }
    ],
    fields: [
      field('rec_payroll_apr26', 'total_wages', 'Total gross wages', inr(1680000), { numeric: 1680000, confidence: 0.97, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: 'HR Operations', confirmedAt: '2026-05-03T11:00:00Z', ref: { row: 38, cell: 'E38' } }),
      field('rec_payroll_apr26', 'epf_employee', 'EPF — employee contribution', inr(70200), { numeric: 70200, confidence: 0.93, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: 'HR Operations', confirmedAt: '2026-05-03T11:00:00Z', ref: { row: 38, cell: 'H38' } }),
      field('rec_payroll_apr26', 'employee_count', 'Employees paid', '35', { numeric: 35, confidence: 0.99, status: 'AUTO_ACCEPTED', ref: { row: 38, cell: 'A38' } })
    ]
  },
  {
    recordId: 'rec_challan_tds_apr26',
    kind: 'TAX_DOCUMENT',
    extractedAt: '2026-05-07T08:25:00Z',
    extractionMethod: 'Challan parser (PDF text layer)',
    metadata: [
      { label: 'Document', value: 'TDS Challan ITNS 281' },
      { label: 'BSR code', value: '0210048' },
      { label: 'CIN', value: '02100482026050700192' },
      { label: 'Paid on', value: '07 May 2026' }
    ],
    fields: [
      field('rec_challan_tds_apr26', 'challan_amount', 'Challan amount', inr(28400), { numeric: 28400, confidence: 0.99, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: FIN, confirmedAt: '2026-05-07T08:30:00Z', ref: { page: 1, locator: 'Challan counterfoil, "Total"' } }),
      field('rec_challan_tds_apr26', 'tds_amount', 'Tax deposited (TDS)', inr(28400), { numeric: 28400, confidence: 0.99, importance: 'CRITICAL', status: 'CONFIRMED', confirmedBy: FIN, confirmedAt: '2026-05-07T08:30:00Z', ref: { page: 1, locator: 'Challan counterfoil, "Tax"' } }),
      field('rec_challan_tds_apr26', 'bsr_code', 'BSR code', '0210048', { confidence: 0.99, status: 'AUTO_ACCEPTED', ref: { page: 1, locator: 'Bank details' } })
    ]
  },
  {
    recordId: 'rec_inv_sales_0091',
    kind: 'SALES_INVOICE',
    extractedAt: '2026-05-04T13:10:00Z',
    extractionMethod: 'Invoice OCR',
    metadata: [
      { label: 'Invoice number', value: 'INV-2026-0091' },
      { label: 'Customer', value: 'Mahindra & Mahindra Ltd' },
      { label: 'Invoice date', value: '12 Apr 2026' },
      { label: 'Place of supply', value: 'Maharashtra (27)' }
    ],
    fields: [
      field('rec_inv_sales_0091', 'invoice_number', 'Invoice number', 'INV-2026-0091', { confidence: 0.98, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Header, top right' } }),
      field('rec_inv_sales_0091', 'buyer_gstin', 'Buyer GSTIN', '27AAACM1234F1Z8', { confidence: 0.82, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Bill-to block' } }),
      field('rec_inv_sales_0091', 'taxable_value', 'Taxable value', inr(750000), { numeric: 750000, confidence: 0.96, status: 'AUTO_ACCEPTED', ref: { page: 1, row: 3, locator: 'Line items, subtotal' } }),
      field('rec_inv_sales_0091', 'tax_amount', 'IGST @ 18%', inr(135000), { numeric: 135000, confidence: 0.71, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Tax summary — text partly blurred in scan' } }),
      field('rec_inv_sales_0091', 'total_invoice_value', 'Invoice total', inr(885000), { numeric: 885000, confidence: 0.97, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Totals, bottom right' } })
    ]
  },
  {
    recordId: 'rec_inv_purchase_0412',
    kind: 'PURCHASE_INVOICE',
    extractedAt: '2026-05-05T09:40:00Z',
    extractionMethod: 'Invoice OCR',
    metadata: [
      { label: 'Invoice number', value: 'BILL-2026-0412' },
      { label: 'Vendor', value: 'Jindal Steel & Power Ltd' },
      { label: 'Invoice date', value: '08 Apr 2026' },
      { label: 'Goods', value: 'Raw alloy steel rods (EN8)' }
    ],
    fields: [
      field('rec_inv_purchase_0412', 'invoice_number', 'Invoice number', 'BILL-2026-0412', { confidence: 0.96, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Header' } }),
      field('rec_inv_purchase_0412', 'vendor_gstin', 'Vendor GSTIN', '27AAACJ5512B1ZP', { confidence: 0.78, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Supplier block' } }),
      field('rec_inv_purchase_0412', 'total_invoice_value', 'Invoice total', inr(620000), { numeric: 620000, confidence: 0.97, status: 'AUTO_ACCEPTED', ref: { page: 1, locator: 'Totals' } }),
      field('rec_inv_purchase_0412', 'tax_amount', 'GST charged', inr(99200), { numeric: 99200, confidence: 0.74, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Tax summary — low scan quality' } }),
      field('rec_inv_purchase_0412', 'itc_available', 'ITC claimable on this invoice', inr(99200), { numeric: 99200, confidence: 0.74, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Same as GST charged' } })
    ]
  },
  {
    recordId: 'rec_bill_expense_power',
    kind: 'EXPENSE_BILL',
    extractedAt: '2026-05-05T09:50:00Z',
    extractionMethod: 'Bill OCR',
    metadata: [
      { label: 'Issuer', value: 'MSEDCL (Maharashtra State Electricity Distribution)' },
      { label: 'Consumer', value: 'Chakan Plant — 170210044921' },
      { label: 'Billing month', value: 'April 2026' }
    ],
    fields: [
      field('rec_bill_expense_power', 'bill_amount', 'Amount payable', inr(148500), { numeric: 148500, confidence: 0.99, status: 'AUTO_ACCEPTED', ref: { page: 1, locator: 'Bill summary' } }),
      field('rec_bill_expense_power', 'bill_date', 'Bill date', '22 Apr 2026', { confidence: 0.97, status: 'AUTO_ACCEPTED', ref: { page: 1, locator: 'Header' } })
    ]
  },
  {
    recordId: 'rec_notice_gst_asmt10',
    kind: 'GOVERNMENT_NOTICE',
    extractedAt: '2025-05-06T10:20:00Z',
    extractionMethod: 'Notice OCR',
    metadata: [
      { label: 'Issued by', value: 'GST Department, Pune — Jurisdictional Officer' },
      { label: 'Form', value: 'ASMT-10 (Notice for intimation of discrepancies)' },
      { label: 'Return period', value: 'March 2025' }
    ],
    fields: [
      field('rec_notice_gst_asmt10', 'notice_number', 'Notice reference', 'ASMT-10/PUNE/2025-26/0418', { confidence: 0.93, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Header, "Ref. No."' } }),
      field('rec_notice_gst_asmt10', 'notice_date', 'Date of issue', '2025-04-19', { confidence: 0.95, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 1, locator: 'Header, "Date"' } }),
      field('rec_notice_gst_asmt10', 'reply_due_date', 'Reply due by', '2025-05-19', { confidence: 0.86, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 2, locator: 'Paragraph 4 — "within 30 days"' } }),
      field('rec_notice_gst_asmt10', 'discrepancy_amount', 'Excess ITC alleged', inr(48600), { numeric: 48600, confidence: 0.86, importance: 'CRITICAL', status: 'NEEDS_CONFIRMATION', ref: { page: 2, row: 1, locator: 'Annexure, discrepancy table' } })
    ]
  }
];
