import { RequirementDefinition } from '../../types';

/**
 * Structured requirement definitions per compliance procedure — what
 * information and which records a workflow needs, and where each can come
 * from. This is rule-engine data: a real compliance engine would supply it.
 * Procedures without an entry fall back to keyword matching over the
 * compliance's free-text requiredInformation / requiredDocuments.
 */
export const REQUIREMENT_CATALOG: Record<string, RequirementDefinition[]> = {
  proc_gstr1: [
    { id: 'gstin', kind: 'INFORMATION', label: 'GSTIN', profileField: 'registrations.gstin', critical: true },
    { id: 'tax_period', kind: 'INFORMATION', label: 'Tax period being filed', inference: 'TAX_PERIOD', critical: true },
    { id: 'turnover_band', kind: 'INFORMATION', label: 'Turnover band (monthly vs quarterly filing)', inference: 'TURNOVER_BAND' },
    { id: 'outward_value', kind: 'INFORMATION', label: 'Total outward taxable value for the period', extractedFieldKeys: ['total_invoice_value', 'taxable_value'], recordCategories: ['SALES_RECORDS'], critical: true },
    { id: 'outward_tax', kind: 'INFORMATION', label: 'Total output tax for the period', extractedFieldKeys: ['tax_amount', 'total_tax'], recordCategories: ['SALES_RECORDS'], critical: true },
    { id: 'doc_sales_register', kind: 'DOCUMENT', label: 'Sales register for the period', recordCategories: ['SALES_RECORDS'], critical: true },
    { id: 'doc_bank', kind: 'DOCUMENT', label: 'Bank statement (to cross-check receipts against invoices)', recordCategories: ['BANK_RECORDS'] },
    { id: 'doc_accounting', kind: 'DOCUMENT', label: 'Accounting software export / daybook', recordCategories: ['ACCOUNTING_RECORDS'] }
  ],
  proc_gstr3b: [
    { id: 'gstin', kind: 'INFORMATION', label: 'GSTIN', profileField: 'registrations.gstin', critical: true },
    { id: 'tax_period', kind: 'INFORMATION', label: 'Tax period being filed', inference: 'TAX_PERIOD', critical: true },
    { id: 'itc_available', kind: 'INFORMATION', label: 'Input tax credit available', extractedFieldKeys: ['itc_available', 'tax_amount'], recordCategories: ['PURCHASE_RECORDS'], critical: true },
    { id: 'outward_tax', kind: 'INFORMATION', label: 'Output tax liability', extractedFieldKeys: ['tax_amount', 'total_tax'], recordCategories: ['SALES_RECORDS'], critical: true },
    { id: 'doc_sales_register', kind: 'DOCUMENT', label: 'Sales register for the period', recordCategories: ['SALES_RECORDS'], critical: true },
    { id: 'doc_purchase_register', kind: 'DOCUMENT', label: 'Purchase register for the period', recordCategories: ['PURCHASE_RECORDS'], critical: true },
    { id: 'doc_accounting', kind: 'DOCUMENT', label: 'Accounting software export / daybook', recordCategories: ['ACCOUNTING_RECORDS'] }
  ],
  proc_tds_payment: [
    { id: 'tan', kind: 'INFORMATION', label: 'TAN', profileField: 'registrations.tan', critical: true },
    { id: 'tax_period', kind: 'INFORMATION', label: 'Month of deduction', inference: 'TAX_PERIOD', critical: true },
    { id: 'tds_amount', kind: 'INFORMATION', label: 'Total tax deducted for the month', extractedFieldKeys: ['tds_amount', 'challan_amount'], recordCategories: ['TAX_RECORDS', 'PAYROLL'], critical: true },
    { id: 'doc_tds_register', kind: 'DOCUMENT', label: 'Monthly TDS deduction register', recordCategories: ['PAYROLL', 'ACCOUNTING_RECORDS'], critical: true },
    { id: 'doc_challan', kind: 'DOCUMENT', label: 'TDS deposit challan (ITNS 281)', recordCategories: ['TAX_RECORDS'] },
    { id: 'doc_bank', kind: 'DOCUMENT', label: 'Bank statement (to confirm the deposit debit)', recordCategories: ['BANK_RECORDS'] }
  ],
  proc_epfo_ecr: [
    { id: 'epfo', kind: 'INFORMATION', label: 'EPFO establishment code', profileField: 'registrations.epfoCode', critical: true },
    { id: 'tax_period', kind: 'INFORMATION', label: 'Wage month', inference: 'TAX_PERIOD', critical: true },
    { id: 'wages_total', kind: 'INFORMATION', label: 'Total EPF wages and contributions', extractedFieldKeys: ['total_wages', 'epf_employee'], recordCategories: ['PAYROLL'], critical: true },
    { id: 'doc_salary_register', kind: 'DOCUMENT', label: 'Approved salary register', recordCategories: ['PAYROLL'], critical: true }
  ],
  proc_esic_monthly: [
    { id: 'esic', kind: 'INFORMATION', label: 'ESIC registration number', profileField: 'registrations.esicCode', critical: true },
    { id: 'tax_period', kind: 'INFORMATION', label: 'Contribution month', inference: 'TAX_PERIOD', critical: true },
    { id: 'doc_salary_register', kind: 'DOCUMENT', label: 'Approved salary register', recordCategories: ['PAYROLL'], critical: true }
  ],
  proc_pt_monthly: [
    { id: 'ptrc', kind: 'INFORMATION', label: 'Professional Tax registration (PTRC)', profileField: 'registrations.professionalTaxNo', critical: true },
    { id: 'tax_period', kind: 'INFORMATION', label: 'Month of deduction', inference: 'TAX_PERIOD' },
    { id: 'doc_salary_register', kind: 'DOCUMENT', label: 'Salary register showing PT deductions', recordCategories: ['PAYROLL'], critical: true }
  ],
  proc_mca_aoc4: [
    { id: 'cin', kind: 'INFORMATION', label: 'CIN', profileField: 'registrations.cin', critical: true },
    { id: 'financials', kind: 'INFORMATION', label: 'Audited financial statements', userEntry: true, critical: true },
    { id: 'doc_accounting', kind: 'DOCUMENT', label: 'Accounting books / trial balance', recordCategories: ['ACCOUNTING_RECORDS'], periodAgnostic: true },
    { id: 'doc_audit_report', kind: 'DOCUMENT', label: 'Auditor\'s report signed by the statutory auditor', recordCategories: ['OTHER_COMPLIANCE_RECORDS'], periodAgnostic: true, critical: true }
  ],
  proc_dir3_kyc: [
    { id: 'din', kind: 'INFORMATION', label: 'Director Identification Numbers (all directors)', userEntry: true, critical: true },
    { id: 'director_pan', kind: 'INFORMATION', label: 'Director PAN and contact details for OTP verification', userEntry: true }
  ],
  proc_gst_asmt10: [
    { id: 'gstin', kind: 'INFORMATION', label: 'GSTIN', profileField: 'registrations.gstin', critical: true },
    { id: 'notice_ref', kind: 'INFORMATION', label: 'Notice reference number and issue date', extractedFieldKeys: ['notice_number', 'notice_date'], recordCategories: ['OTHER_COMPLIANCE_RECORDS'], critical: true, periodAgnostic: true },
    { id: 'notice_reply_due', kind: 'INFORMATION', label: 'Reply deadline stated in the notice', extractedFieldKeys: ['reply_due_date'], recordCategories: ['OTHER_COMPLIANCE_RECORDS'], critical: true, periodAgnostic: true },
    { id: 'doc_notice', kind: 'DOCUMENT', label: 'Copy of the notice as received', recordCategories: ['OTHER_COMPLIANCE_RECORDS'], periodAgnostic: true, critical: true },
    { id: 'doc_purchase_register', kind: 'DOCUMENT', label: 'Purchase register for the period in the notice', recordCategories: ['PURCHASE_RECORDS'], periodAgnostic: true },
    { id: 'explanation', kind: 'INFORMATION', label: 'Your explanation for each discrepancy raised', userEntry: true, critical: true }
  ]
};
