import { MyCAKnowledgeNode } from '../../types';

export const VERIFIED_MYCA_KNOWLEDGE_BASE: MyCAKnowledgeNode[] = [
  {
    topic: 'GSTR-1 Outward Supplies',
    keywords: ['gstr-1', 'gstr1', 'sales return', 'outward supplies', 'sales invoices', 'hsn'],
    acts: ['Central Goods and Services Tax Act, 2017 (Section 37)', 'CGST Rules (Rule 59)'],
    summary: 'GSTR-1 is the monthly or quarterly statement of all outward supplies of goods and services made by a registered taxpayer. Businesses with turnover exceeding ₹5 Crore must file monthly by the 11th of the following month.',
    applicabilityCriteria: 'Applicable to all regular GST-registered entities making taxable outward supplies. Monthly filing applies if turnover exceeds ₹5 Crore or if monthly frequency was opted under QRMP.',
    procedureIds: ['proc_gstr1'],
    disclaimer: 'Note: Unreported invoices in GSTR-1 prevent your buyer from claiming input tax credit (ITC) in GSTR-2B, leading to commercial disputes and scrutiny notices.'
  },
  {
    topic: 'TDS Monthly Deposit (Challan 281)',
    keywords: ['tds', 'challan 281', 'itns 281', 'tan', 'tax deducted at source', '194c', '194j', '192'],
    acts: ['Income-tax Act, 1961 (Section 200 read with Rule 30)'],
    summary: 'Any person or corporate entity deducting TDS (on vendor payments, contractor charges, rent, legal fees, or employee salaries) must deposit the deducted tax to the Central Government by the 7th of the following calendar month (or 30th April for March deductions).',
    applicabilityCriteria: 'Applicable to all entities having a TAN (Tax Deduction and Collection Account Number) who made payments subject to TDS during the preceding calendar month.',
    procedureIds: ['proc_tds_payment'],
    disclaimer: 'Warning: Late deposit attracts mandatory interest under Section 201(1A) at 1.5% per month or part of a month. Continuous default may trigger prosecution proceedings.'
  },
  {
    topic: 'EPFO Electronic Challan cum Return (ECR)',
    keywords: ['epf', 'pf', 'epfo', 'provident fund', 'ecr', 'uan', 'employees'],
    acts: ['Employees’ Provident Funds and Miscellaneous Provisions Act, 1952 (Section 6)'],
    summary: 'Establishments employing 20 or more persons are mandatorily covered under the EPF Act. Employers must deduct 12% from eligible employees’ wages, contribute 12% employer share, and submit the monthly ECR and payment by the 15th of each month.',
    applicabilityCriteria: 'Every factory or commercial establishment employing 20 or more persons.',
    procedureIds: ['proc_epfo_ecr'],
    disclaimer: 'Failure to deposit employee deductions constitutes criminal breach of trust under Section 406/409 of the Indian Penal Code.'
  },
  {
    topic: 'MCA Form AOC-4 Financial Statements',
    keywords: ['aoc-4', 'aoc4', 'roc', 'mca', 'annual accounts', 'balance sheet', 'agm', 'companies act'],
    acts: ['Companies Act, 2013 (Section 137 read with Rule 12)'],
    summary: 'Every incorporated company must file its audited balance sheet, statement of profit and loss, directors’ report, and auditor’s report with the Registrar of Companies (RoC) within 30 days of its Annual General Meeting (AGM).',
    applicabilityCriteria: 'All Private Limited, Public Limited, and One Person Companies registered with the Ministry of Corporate Affairs.',
    procedureIds: ['proc_mca_aoc4'],
    disclaimer: 'Delay in filing AOC-4 attracts steep statutory late fees of ₹100 per day with no upper ceiling until filed.'
  },
  {
    topic: 'GSTR-3B Summary Return & ITC Reversal',
    keywords: ['gstr-3b', 'gstr3b', 'itc', 'input tax credit', 'gstr-2b', 'pmt-06'],
    acts: ['Central Goods and Services Tax Act, 2017 (Section 39)'],
    summary: 'GSTR-3B is a monthly summary return wherein taxpayers declare total outward supplies, reverse ineligible ITC under Section 17(5), offset output tax against verified GSTR-2B credit, and discharge the balance tax in cash via PMT-06 challan by the 20th.',
    applicabilityCriteria: 'All regular taxpayers registered under GST.',
    procedureIds: ['proc_gstr3b'],
    disclaimer: 'Excess claim of ITC beyond GSTR-2B by more than allowed variance triggers automated system demands under Section 73.'
  }
];
