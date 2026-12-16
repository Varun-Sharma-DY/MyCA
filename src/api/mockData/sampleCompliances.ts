import { ComplianceItem } from '../../types';

export const SAMPLE_COMPLIANCES: ComplianceItem[] = [
  {
    id: 'cmp_gstr1_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_gstr1',
    relevantPeriod: { code: '2026-04', label: 'April 2026' },
    name: 'GSTR-1 (Outward Supplies Return)',
    code: 'GSTR-1',
    category: 'GST',
    status: 'DUE_SOON',
    dueDate: '2025-05-11',
    daysRemaining: 4,
    frequency: 'MONTHLY',
    priority: 'HIGH',
    reasonApplicable: 'Your business is GST-registered with annual turnover exceeding ₹5 Crore, requiring regular monthly filing of all outward B2B, B2C, and export invoices under the standard GST scheme.',
    requiredInformation: [
      'B2B Tax Invoices with valid GSTINs and HSN 6-digit codes',
      'Credit & Debit Notes issued during the tax period',
      'Export Invoices (with/without payment of IGST and shipping bill details)',
      'HSN-wise summary of outward supplies',
      'Document summary (serial numbers of invoices issued, cancelled)'
    ],
    requiredDocuments: [
      'Sales Register from ERP / Tally for April 2025',
      'E-Way Bills and E-Invoices IRN reconciliation reports',
      'Export shipping bills and commercial invoices'
    ],
    statutoryAuthority: 'Goods and Services Tax Network (GSTN) / CBIC',
    estimatedPenaltyPerDay: '₹50 per day (₹25 CGST + ₹25 SGST) up to maximum ₹10,000 per return',
    officialSource: {
      actName: 'Central Goods and Services Tax Act, 2017',
      sectionOrRule: 'Section 37 read with Rule 59 of CGST Rules',
      officialGazetteRef: 'Notification No. 83/2020 – Central Tax',
      summary: 'Every registered person, other than an Input Service Distributor or a non-resident taxable person, shall furnish electronically the details of outward supplies of goods or services.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Review Scope & Applicability',
        description: 'GSTR-1 is the monthly statement of outward supplies. Since Sharma Engineering exports precision shafts and supplies domestically to tier-1 OEMs, all B2B invoices and Zero-Rated export invoices must be reported.',
        requiredInformation: ['Tax period: April 2025', 'Turnover category: > ₹5 Crore (Monthly cycle)'],
        requiredDocuments: ['Monthly sales register from accounting software']
      },
      {
        stepNumber: 2,
        title: 'Export Sales Register from Accounting Software',
        description: 'Generate the GSTR-1 JSON or Excel file from Tally Prime / ERP ensuring all e-invoices with IRN are accurately synchronized.',
        requiredInformation: ['B2B Sales Total: ₹1,54,20,000', 'IGST: ₹18,40,000', 'CGST: ₹4,65,000', 'SGST: ₹4,65,000'],
        requiredDocuments: ['Tally GSTR-1 Export JSON'],
        portalActionLink: {
          name: 'GST Common Portal (Filing Section)',
          url: 'https://services.gst.gov.in/services/login'
        }
      },
      {
        stepNumber: 3,
        title: 'Reconcile E-Invoicing & E-Way Bills',
        description: 'Cross-check that auto-populated E-Invoice IRN records in GSTR-1 Table 4A/6A match your physical delivery dispatch notes.',
        requiredInformation: ['Total 42 B2B invoices', '3 Export consignments (Nhava Sheva Port)'],
        requiredDocuments: ['IRN Master Register'],
        warnings: [
          'Any discrepancy between E-Invoice portal and GSTR-1 will trigger automated Section 73 automated scrutiny notices.'
        ]
      },
      {
        stepNumber: 4,
        title: 'Verify HSN Summary & Tax Liability',
        description: 'Verify 6-digit HSN codes (e.g. 8483 for transmission shafts and gears). Check total tax computation before generating return summary.',
        requiredInformation: ['HSN Chapter 8483 and 8708 summaries'],
        requiredDocuments: ['HSN Summary worksheet'],
        requiresProfessionalAssistance: false
      },
      {
        stepNumber: 5,
        title: 'Upload to GSTN & File with Digital Signature (DSC)',
        description: 'Upload JSON on the GST portal, generate summary, preview draft PDF, and authenticate using the Director Class-3 DSC or EVC.',
        requiredInformation: ['Digital Signature Certificate (DSC) of Director Rajesh Sharma'],
        requiredDocuments: ['Draft GSTR-1 Summary PDF'],
        portalActionLink: {
          name: 'Open GST Portal Return Dashboard',
          url: 'https://return.gst.gov.in'
        },
        warnings: [
          'Filing cannot be revised once submitted. Ensure all invoice corrections or credit notes are included prior to DSC affixation.'
        ]
      }
    ],
    recordCollectionCadence: 'Weekly, every Monday (ahead of the statutory 11th deadline)',
    isRecurring: true,
    nextOccurrenceDate: '2025-06-11'
  },
  {
    id: 'cmp_tds_challan_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_tds_payment',
    relevantPeriod: { code: '2026-04', label: 'April 2026' },
    name: 'TDS Monthly Deposit (Challan ITNS 281)',
    code: 'TDS-281',
    category: 'INCOME_TAX',
    status: 'OVERDUE',
    dueDate: '2025-05-07',
    daysRemaining: -2,
    frequency: 'MONTHLY',
    priority: 'HIGH',
    reasonApplicable: 'Your business deducted Tax Deducted at Source (TDS) under Section 194C (Contractors), 194J (Professional fees), and 192 (Salaries) during April 2025. Mandatory deposit required by 7th of following month.',
    requiredInformation: [
      'TAN: PNEA12938B',
      'Assessment Year: 2026-2027',
      'Nature of Payment code: 94C (Contractor payments), 94J (Legal/Tech fees), 92B (Salaries)',
      'Total tax deducted amount: ₹1,42,850'
    ],
    requiredDocuments: [
      'Monthly TDS Deduction Register from Payroll & Accounts',
      'Vendor invoices with TDS deduction entries'
    ],
    statutoryAuthority: 'Income Tax Department / Central Board of Direct Taxes (CBDT)',
    estimatedPenaltyPerDay: 'Interest @ 1.5% per month or part of a month from the date of deduction under Section 201(1A)',
    officialSource: {
      actName: 'Income-tax Act, 1961',
      sectionOrRule: 'Section 200(1) read with Rule 30 of Income Tax Rules',
      officialGazetteRef: 'CBDT Circular No. 01/2021',
      summary: 'Any person deducting tax in accordance with Chapter XVII-B shall pay the sum so deducted to the credit of the Central Government by 7th of the following month.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Compute Section-Wise Deductions',
        description: 'Compile all TDS deducted in April 2025: Section 192 (Salaries: ₹68,000), Section 194C (Factory security & transport: ₹42,850), Section 194J (Consultancy & audit: ₹32,000).',
        requiredInformation: ['Total Payable: ₹1,42,850 + statutory delay interest'],
        requiredDocuments: ['April 2025 TDS Ledger']
      },
      {
        stepNumber: 2,
        title: 'Generate E-Challan on Protean/TIN-NSDL or e-Filing Portal',
        description: 'Log into the Income Tax e-Filing portal under e-Pay Tax using TAN PNEA12938B. Select Challan No./ITNS 281 for Company Deductees (Major Head 0020).',
        requiredInformation: ['Head: (0020) Company Deductees', 'Minor Head: (200) TDS Payable by Taxpayer'],
        requiredDocuments: [],
        portalActionLink: {
          name: 'Income Tax e-Pay Tax Portal',
          url: 'https://eportal.incometax.gov.in/iec/foservices/#/e-pay-tax-prelogin/user-details'
        }
      },
      {
        stepNumber: 3,
        title: 'Authorize Net Banking / NEFT Payment & Capture BSR Code',
        description: 'Complete transaction via authorized corporate bank. Download the paid challan receipt containing Challan Reference Number (CRN), BSR Code, and CIN.',
        requiredInformation: ['BSR Code (7 digits)', 'Challan Date', 'Challan Serial No.'],
        requiredDocuments: ['Paid Challan 281 PDF Receipt']
      },
      {
        stepNumber: 4,
        title: 'Record Payment in MyCA Register',
        description: 'Log the BSR code and Challan serial number in MyCA so it automatically maps into your upcoming quarterly Form 24Q and 26Q return filings.',
        requiredInformation: ['Challan CRN / BSR details'],
        requiredDocuments: ['Challan receipt']
      }
    ]
  },
  {
    id: 'cmp_pf_ecr_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_epfo_ecr',
    relevantPeriod: { code: '2026-04', label: 'April 2026' },
    name: 'EPFO Electronic Challan cum Return (ECR)',
    code: 'EPFO-ECR',
    category: 'PAYROLL',
    status: 'DUE_SOON',
    dueDate: '2025-05-15',
    daysRemaining: 8,
    frequency: 'MONTHLY',
    priority: 'HIGH',
    reasonApplicable: 'Your business employs 35 full-time staff (exceeding the statutory threshold of 20 employees under the Employees Provident Funds & Misc Provisions Act, 1952).',
    requiredInformation: [
      'Establishment ID: MH/BAN/0048219/000',
      'Active Universal Account Numbers (UAN) for 35 employees',
      'Wage details: Basic + DA breakups',
      'EPF contribution (12% employee + 12% employer breakup under Accounts 1, 2, 10, 21, 22)'
    ],
    requiredDocuments: [
      'April 2025 Finalized Salary Sheet',
      'Form 11 declarations for 2 newly joined CNC operators'
    ],
    statutoryAuthority: 'Employees’ Provident Fund Organisation (EPFO), Ministry of Labour',
    estimatedPenaltyPerDay: 'Damages under Section 14B (up to 25% p.a.) plus interest under Section 7Q @ 12% p.a.',
    officialSource: {
      actName: 'Employees’ Provident Funds and Miscellaneous Provisions Act, 1952',
      sectionOrRule: 'Section 6 and Scheme Para 38',
      officialGazetteRef: 'EPFO Circular No. R-I/ECR/2012',
      summary: 'The employer shall pay the contributions payable by himself and the employees within 15 days of the close of every month.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Finalize Attendance & Salary Registers',
        description: 'Lock total working days, non-contributory period (NCP) days, and gross EPF wages capped at ₹15,000 or actual wages as opted.',
        requiredInformation: ['Total 35 employees', 'Total EPF wages: ₹4,90,000'],
        requiredDocuments: ['Signed April Payroll Master']
      },
      {
        stepNumber: 2,
        title: 'Generate ECR Text File (#~# delimiter format)',
        description: 'Format the payroll output to match EPFO specification (UAN, Member Name, Gross, EPF, EPS, EDLI wages, EE share, ER share).',
        requiredInformation: ['Text file checksum', 'Employee wage breakups'],
        requiredDocuments: ['ECR.txt upload payload']
      },
      {
        stepNumber: 3,
        title: 'Upload ECR on EPFO Unified Employer Portal',
        description: 'Upload file under Payments > ECR Upload. Verify verification summary against wage sheet.',
        requiredInformation: ['TRRN (Temporary Return Reference Number)'],
        requiredDocuments: ['Draft ECR PDF statement'],
        portalActionLink: {
          name: 'EPFO Unified Employer Portal',
          url: 'https://unifiedportal-emp.epfindia.gov.in/epfo/'
        }
      },
      {
        stepNumber: 4,
        title: 'Pay Challan via Net Banking & Capture TRRN',
        description: 'Approve generated challan and pay through linked corporate bank account. Download the official payment confirmation slip.',
        requiredInformation: ['TRRN Receipt Number', 'Transaction Reference'],
        requiredDocuments: ['EPFO Payment Confirmation Slip']
      }
    ]
  },
  {
    id: 'cmp_gstr3b_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_gstr3b',
    relevantPeriod: { code: '2026-04', label: 'April 2026' },
    name: 'GSTR-3B (Monthly Summary & Tax Payment)',
    code: 'GSTR-3B',
    category: 'GST',
    status: 'UPCOMING',
    dueDate: '2025-05-20',
    daysRemaining: 13,
    frequency: 'MONTHLY',
    priority: 'HIGH',
    reasonApplicable: 'Mandatory self-assessed summary return of outward and inward supplies, input tax credit (ITC) claim reconciliation against GSTR-2B, and net tax liability discharge.',
    requiredInformation: [
      'GSTR-2B auto-drafted ITC statement',
      'Ineligible ITC under Section 17(5) reversal items',
      'Electronic Cash & Credit Ledger balances'
    ],
    requiredDocuments: [
      'April GSTR-2B Statement from GSTN',
      'Purchase register with vendor GSTINs'
    ],
    statutoryAuthority: 'Goods and Services Tax Network (GSTN) / CBIC',
    estimatedPenaltyPerDay: 'Late fee ₹50/day plus interest @ 18% p.a. on net cash tax liability under Section 50',
    officialSource: {
      actName: 'Central Goods and Services Tax Act, 2017',
      sectionOrRule: 'Section 39 read with Rule 61',
      summary: 'Every registered person shall furnish a return for every calendar month or part thereof on or before the twentieth day of the month succeeding such month.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Verify GSTR-2B ITC Auto-Population',
        description: 'Wait for 14th May when GSTR-2B is generated based on vendor GSTR-1 filings. Reconcile eligible ITC for raw materials and engineering spares.',
        requiredInformation: ['Total Available ITC: ₹14,20,000'],
        requiredDocuments: ['GSTR-2B Excel']
      },
      {
        stepNumber: 2,
        title: 'Apply Section 17(5) Blocked Credit Reversals',
        description: 'Identify any food/beverage or motor vehicle purchase tax credits that cannot be availed and reverse under Table 4(B).',
        requiredInformation: ['Blocked credits amount: ₹18,500'],
        requiredDocuments: ['Ineligible credit schedule']
      },
      {
        stepNumber: 3,
        title: 'Offset Output Tax Against ITC & Pay Balance in Cash',
        description: 'Utilize available IGST/CGST/SGST credit rules and generate PMT-06 challan for net payable balance.',
        requiredInformation: ['Net Cash Payable: ₹3,85,000'],
        requiredDocuments: ['PMT-06 Challan receipt']
      },
      {
        stepNumber: 4,
        title: 'File GSTR-3B using DSC',
        description: 'Affix Director DSC, obtain ARN (Application Reference Number), and download official filed return PDF.',
        requiredInformation: ['ARN Number'],
        requiredDocuments: ['Filed GSTR-3B Acknowledgement']
      }
    ]
  },
  {
    id: 'cmp_esic_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_esic_monthly',
    relevantPeriod: { code: '2026-04', label: 'April 2026' },
    name: 'ESIC Monthly Contribution & Return',
    code: 'ESIC-MONTHLY',
    category: 'PAYROLL',
    status: 'UPCOMING',
    dueDate: '2025-05-15',
    daysRemaining: 8,
    frequency: 'MONTHLY',
    priority: 'MEDIUM',
    reasonApplicable: 'Factory employs workers earning monthly gross wages ≤ ₹21,000 covered under Employees State Insurance Act.',
    requiredInformation: [
      'ESIC Employer Code: 31000492810001001',
      'Covered workers count: 18 employees',
      'Employee contribution 0.75% + Employer contribution 3.25%'
    ],
    requiredDocuments: [
      'ESIC wage sheet for April 2025'
    ],
    statutoryAuthority: 'Employees’ State Insurance Corporation (ESIC)',
    estimatedPenaltyPerDay: 'Interest @ 12% p.a. for each day of default under Regulation 31-A',
    officialSource: {
      actName: 'Employees’ State Insurance Act, 1948',
      sectionOrRule: 'Section 39 and Regulation 31 of ESI (General) Regulations',
      summary: 'An employer who fails to pay contribution within 15 days of the month is liable to pay interest and statutory damages.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Calculate Wages of Covered Employees',
        description: 'Filter staff earning gross wages ≤ ₹21,000 per month (18 shop-floor technicians).',
        requiredInformation: ['Total ESIC covered wages: ₹2,88,000'],
        requiredDocuments: ['ESIC worker attendance register']
      },
      {
        stepNumber: 2,
        title: 'Upload Monthly Contribution on ESIC Portal',
        description: 'Upload Excel template on esic.in under Monthly Contribution.',
        requiredInformation: ['Total Contribution: ₹11,520 (EE ₹2,160 + ER ₹9,360)'],
        requiredDocuments: ['ESIC contribution template'],
        portalActionLink: {
          name: 'ESIC Portal Login',
          url: 'https://www.esic.in/EmployerPortal/'
        }
      },
      {
        stepNumber: 3,
        title: 'Generate Challan & Complete Payment',
        description: 'Generate online challan and pay through Net Banking.',
        requiredInformation: ['Challan number'],
        requiredDocuments: ['Paid ESIC Challan']
      }
    ]
  },
  {
    id: 'cmp_mca_aoc4_fy',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_mca_aoc4',
    name: 'MCA Form AOC-4 (Filing Financial Statements)',
    code: 'AOC-4',
    category: 'MCA',
    status: 'UPCOMING',
    dueDate: '2025-10-30',
    daysRemaining: 167,
    frequency: 'ANNUAL',
    priority: 'MEDIUM',
    reasonApplicable: 'As an incorporated Private Limited Company under Companies Act 2013, filing audited balance sheet, profit & loss statement, and directors report within 30 days of AGM is mandatory.',
    requiredInformation: [
      'CIN: U29253MH2019PTC324108',
      'Audited Balance Sheet & Profit and Loss account',
      'Statutory Auditor’s Report with UDIN',
      'Directors’ Report with Corporate Social Responsibility disclosure if applicable',
      'Notice of Annual General Meeting (AGM)'
    ],
    requiredDocuments: [
      'Audited Financial Statements signed by Directors and Statutory Auditor',
      'Auditor Report with ICAI UDIN',
      'Board Resolutions adopting accounts'
    ],
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA) / RoC Pune',
    estimatedPenaltyPerDay: '₹100 per day of continuing default under Section 137(3) with no upper cap for company and directors',
    officialSource: {
      actName: 'Companies Act, 2013',
      sectionOrRule: 'Section 137 read with Rule 12 of Companies (Accounts) Rules, 2014',
      summary: 'A copy of the financial statements, including consolidated financial statement, if any, along with all the documents which are required to be attached, shall be filed with the Registrar within thirty days of the AGM.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Statutory Audit Sign-off by Chartered Accountant',
        description: 'Audit of financial statements by an independent statutory auditor and generation of ICAI UDIN.',
        requiredInformation: ['ICAI UDIN number', 'Auditor Membership No.'],
        requiredDocuments: ['Signed Independent Auditor Report'],
        requiresProfessionalAssistance: true,
        professionalAssistanceReason: 'Companies Act 2013 mandates statutory audit of financial statements and certification of Form AOC-4 by a practicing Chartered Accountant (FCA/ACA) or Company Secretary.'
      },
      {
        stepNumber: 2,
        title: 'Convene Board Meeting & AGM',
        description: 'Adopt accounts at the Annual General Meeting of shareholders.',
        requiredInformation: ['AGM Date', 'Attendance register'],
        requiredDocuments: ['Minutes of AGM']
      },
      {
        stepNumber: 3,
        title: 'Fill V3 E-Form on MCA21 Portal',
        description: 'Complete the web-form AOC-4 on the MCA V3 portal with XBRL / non-XBRL attachments.',
        requiredInformation: ['SRN tracking number'],
        requiredDocuments: ['Attached PDF exhibits with Director DSC'],
        portalActionLink: {
          name: 'MCA21 V3 Portal',
          url: 'https://www.mca.gov.in/content/mca/global/en/home.html'
        }
      },
      {
        stepNumber: 4,
        title: 'Certify with Professional DSC & Pay MCA Fees',
        description: 'Affix Director DSC and Practicing Professional DSC, make payment of statutory filing fee, and store MCA Challan with SRN.',
        requiredInformation: ['SRN acknowledgement', 'Challan fee receipt'],
        requiredDocuments: ['MCA Payment Challan']
      }
    ]
  },
  {
    id: 'cmp_pt_return_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_pt_monthly',
    relevantPeriod: { code: '2026-04', label: 'April 2026' },
    name: 'Maharashtra Professional Tax Return (PTRC Form III-B)',
    code: 'PTRC-IIIB',
    category: 'PAYROLL',
    status: 'COMPLETED',
    dueDate: '2025-04-30',
    daysRemaining: 0,
    frequency: 'MONTHLY',
    priority: 'LOW',
    reasonApplicable: 'Maharashtra State Tax on Professions, Trades, Callings and Employments Act requires employer holding PTRC to deduct tax from employees earning > ₹7,500/month and file monthly return.',
    requiredInformation: [
      'PTRC Number: 27489218290P',
      'Total employees subjected to PT: 35',
      'Deduction rate: ₹200/month (₹300 in February)'
    ],
    requiredDocuments: [
      'Monthly PTRC Deduction sheet'
    ],
    statutoryAuthority: 'Maharashtra Department of Goods and Services Tax (MGSTD)',
    estimatedPenaltyPerDay: 'Late fee ₹1,000 plus interest @ 1.25% per month under Section 9',
    officialSource: {
      actName: 'Maharashtra State Tax on Professions, Trades, Callings and Employments Act, 1975',
      sectionOrRule: 'Section 6 and Rule 11',
      summary: 'Every registered employer shall submit a monthly return in Form III-B accompanied by challan of payment.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Compute Tax Deducted from Staff Wages',
        description: '35 employees earning > ₹10,000/mo = 35 × ₹200 = ₹7,000.',
        requiredInformation: ['Total PT deducted: ₹7,000'],
        requiredDocuments: ['Salary deduction ledger']
      },
      {
        stepNumber: 2,
        title: 'Submit Form III-B on Mahagst Portal',
        description: 'File e-return on www.mahagst.gov.in using PTRC TIN.',
        requiredInformation: ['TIN number'],
        requiredDocuments: ['Acknowledgement copy'],
        portalActionLink: {
          name: 'MahaGST Portal',
          url: 'https://mahagst.gov.in'
        }
      }
    ],
    filedAt: '2025-04-28T14:32:00Z',
    acknowledgementNumber: 'MH-PTRC-2025-04-89214',
    challanNumber: 'GRAS-MH-2025-8912',
    filedBy: 'Vikram Patil',
    verifiedByCa: true,
    recordCollectionCadence: 'Monthly, by the 25th (ahead of the statutory 30th deadline)',
    isRecurring: true,
    nextOccurrenceDate: '2025-05-31'
  },
  {
    id: 'cmp_dir3kyc_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_dir3_kyc',
    name: 'DIR-3 KYC (Director KYC Annual Filing)',
    code: 'DIR-3-KYC',
    category: 'MCA',
    status: 'NEEDS_INFO',
    dueDate: '2025-09-30',
    daysRemaining: 143,
    frequency: 'ANNUAL',
    priority: 'MEDIUM',
    reasonApplicable: 'Every individual holding a Director Identification Number (DIN) as of March 31 of a financial year must complete KYC annually with the MCA to keep the DIN active.',
    requiredInformation: [
      'Director Identification Number (DIN) for each director',
      'Director PAN and Aadhaar-linked mobile/email for OTP verification',
      'Digital Signature Certificate (DSC) of each director'
    ],
    requiredDocuments: [
      'DIN allotment letters',
      'Director PAN and Aadhaar copies'
    ],
    statutoryAuthority: 'Ministry of Corporate Affairs (MCA)',
    estimatedPenaltyPerDay: 'Flat ₹5,000 late filing fee per director if filed after the due date (no daily accrual)',
    officialSource: {
      actName: 'Companies Act, 2013',
      sectionOrRule: 'Section 153 read with Rule 12A of the Companies (Appointment and Qualification of Directors) Rules, 2014',
      summary: 'Every director allotted a DIN must submit e-Form DIR-3 KYC to the Registrar on or before the annual due date to keep the DIN in "Approved" status.'
    },
    missingInfoFields: [
      'Director Identification Numbers (DIN) for all directors — not yet on file in your Business Profile'
    ],
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Collect DIN & KYC Details for Each Director',
        description: 'MyCA does not have a DIN on file for your directors yet. Add each director\'s DIN in Business Profile → Members before this obligation can be scoped and scheduled.',
        requiredInformation: ['DIN for each director', 'Director PAN'],
        requiredDocuments: ['DIN allotment letter'],
        requiresProfessionalAssistance: true,
        professionalAssistanceReason: 'DSC-based e-Form filing is typically handled by your company secretary or CA.'
      },
      {
        stepNumber: 2,
        title: 'File e-Form DIR-3 KYC on the MCA Portal',
        description: 'Once DINs are on file, complete OTP-based web KYC or e-Form filing for each director before September 30.',
        requiredInformation: ['Verified mobile/email per director'],
        requiredDocuments: [],
        portalActionLink: {
          name: 'MCA21 Portal',
          url: 'https://www.mca.gov.in'
        }
      }
    ],
    recordCollectionCadence: 'Annual, collected once directors are confirmed',
    isRecurring: true,
    nextOccurrenceDate: '2026-09-30'
  },
  {
    id: 'cmp_cmp08_current',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_cmp08',
    name: 'CMP-08 (Composition Scheme Quarterly Statement)',
    code: 'CMP-08',
    category: 'GST',
    status: 'NOT_APPLICABLE',
    dueDate: '2025-07-18',
    daysRemaining: 0,
    frequency: 'QUARTERLY',
    priority: 'LOW',
    reasonApplicable: 'CMP-08 applies only to taxpayers registered under the GST Composition Scheme.',
    requiredInformation: [],
    requiredDocuments: [],
    statutoryAuthority: 'Goods and Services Tax Network (GSTN) / CBIC',
    officialSource: {
      actName: 'Central Goods and Services Tax Act, 2017',
      sectionOrRule: 'Section 10 read with Rule 62 of CGST Rules',
      summary: 'A registered person who has opted for the Composition Scheme must furnish a quarterly statement of self-assessed tax in Form GST CMP-08.'
    },
    notApplicableReason: 'Sharma Engineering Private Limited is registered under the regular GST scheme (GSTIN 27AAACS8921K1Z4), not the Composition Scheme — turnover of ₹18.5 Cr is well above the ₹1.5 Cr Composition Scheme threshold. This obligation does not apply and requires no action.',
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Applicability Check',
        description: 'MyCA verified your GST registration type against GSTN records reflected in your Business Profile. Your GSTIN is registered under the regular scheme, so Composition Scheme statements do not apply to you.',
        requiredInformation: ['GST registration type: Regular'],
        requiredDocuments: []
      }
    ],
    isRecurring: false
  },
  {
    id: 'cmp_asmt10_notice',
    businessId: 'biz_sharma_eng_01',
    procedureId: 'proc_gst_asmt10',
    relevantPeriod: { code: '2025-03', label: 'March 2025' },
    name: 'GST Notice ASMT-10 — Reply to Scrutiny of Returns',
    code: 'ASMT-10-REPLY',
    category: 'GST',
    status: 'DUE_SOON',
    dueDate: '2025-05-19',
    daysRemaining: 10,
    frequency: 'EVENT_BASED',
    priority: 'HIGH',
    reasonApplicable: 'The GST officer issued a scrutiny notice (Form ASMT-10) on your March 2025 return, pointing out a difference between ITC claimed and GSTR-2B. A reply in Form ASMT-11 is due within 30 days of the notice.',
    requiredInformation: [
      'Notice reference number and date of issue',
      'The specific discrepancies the officer has listed',
      'ITC reconciliation for the notice period (books vs GSTR-2B)',
      'Explanation of each discrepancy, with supporting invoices'
    ],
    requiredDocuments: [
      'Copy of the ASMT-10 notice as received',
      'Purchase register and vendor invoices for the period',
      'GSTR-2B statement for the period'
    ],
    statutoryAuthority: 'GST Department — Jurisdictional Officer',
    estimatedPenaltyPerDay: 'If no reply is filed, the officer may proceed to issue a show-cause notice under Section 73/74, with interest and penalty.',
    officialSource: {
      actName: 'Central Goods and Services Tax Act, 2017',
      sectionOrRule: 'Section 61 read with Rule 99 of CGST Rules',
      summary: 'Where a discrepancy is noticed in a return, the proper officer may issue a notice in Form ASMT-10; the registered person may accept the discrepancy and pay, or furnish an explanation in Form ASMT-11.'
    },
    workflowSteps: [
      {
        stepNumber: 1,
        title: 'Read the notice and list each discrepancy',
        description: 'Note the exact discrepancies and the period the officer has raised. Do not reply on the portal until you know which items you accept and which you dispute.',
        requiredInformation: ['Notice number and date', 'Each discrepancy raised'],
        requiredDocuments: ['ASMT-10 notice copy'],
        requiresProfessionalAssistance: true,
        professionalAssistanceReason: 'Whether to accept, pay, or dispute a discrepancy — and how to word an explanation to the department — is a matter of professional judgment.'
      },
      {
        stepNumber: 2,
        title: 'Reply in Form ASMT-11 on the GST portal',
        description: 'Furnish your explanation and supporting documents through the GST portal within 30 days of the notice.',
        requiredInformation: ['Explanation per discrepancy'],
        requiredDocuments: ['Supporting invoices', 'ITC reconciliation'],
        requiresProfessionalAssistance: true,
        professionalAssistanceReason: 'A reply is a formal communication with the tax authority and may later be relied on in proceedings.',
        portalActionLink: {
          name: 'GST Portal — Notices and Orders',
          url: 'https://services.gst.gov.in'
        },
        warnings: ['If the reply is not accepted, the matter can escalate to a show-cause notice and adjudication.']
      }
    ],
    isRecurring: false
  }
];

/**
 * Demonstration history: filings already completed in earlier periods, so the
 * Completed filter, the activity of each module and the filing-status counts
 * show realistic usage. Built from the current items so every field stays valid.
 */
const completedCopy = (
  code: string,
  overrides: Pick<ComplianceItem, 'id' | 'relevantPeriod' | 'dueDate' | 'filedAt' | 'acknowledgementNumber' | 'filedBy'> & Partial<ComplianceItem>
): ComplianceItem | null => {
  const base = SAMPLE_COMPLIANCES.find(c => c.code === code);
  if (!base) return null;
  return { ...base, status: 'COMPLETED', daysRemaining: 0, verifiedByCa: true, ...overrides };
};

const COMPLETED_HISTORY = [
  completedCopy('GSTR-1', { id: 'cmp_gstr1_mar25', relevantPeriod: { code: '2025-03', label: 'March 2025' }, dueDate: '2025-04-11', filedAt: '2025-04-09T11:20:00Z', acknowledgementNumber: 'AA2704250098123', filedBy: 'Kavita Menon' }),
  completedCopy('GSTR-3B', { id: 'cmp_gstr3b_mar25', relevantPeriod: { code: '2025-03', label: 'March 2025' }, dueDate: '2025-04-20', filedAt: '2025-04-18T16:05:00Z', acknowledgementNumber: 'AA2704250176544', filedBy: 'Kavita Menon' }),
  completedCopy('TDS-281', { id: 'cmp_tds281_mar25', relevantPeriod: { code: '2025-03', label: 'March 2025' }, dueDate: '2025-04-30', filedAt: '2025-04-24T10:42:00Z', acknowledgementNumber: 'BSR0210048-24042025-00117', filedBy: 'Kavita Menon' }),
  completedCopy('EPFO-ECR', { id: 'cmp_epfo_mar25', relevantPeriod: { code: '2025-03', label: 'March 2025' }, dueDate: '2025-04-15', filedAt: '2025-04-12T13:15:00Z', acknowledgementNumber: 'ECR-MHBAN0048219-0325-7781', filedBy: 'Rohan Verma' }),
  completedCopy('ESIC-MONTHLY', { id: 'cmp_esic_mar25', relevantPeriod: { code: '2025-03', label: 'March 2025' }, dueDate: '2025-04-15', filedAt: '2025-04-14T12:30:00Z', acknowledgementNumber: 'ESIC-31000492810001001-0325', filedBy: 'Rohan Verma' }),
  completedCopy('AOC-4', { id: 'cmp_aoc4_fy2324', relevantPeriod: { code: 'FY2023-24', label: 'FY 2023-24' }, dueDate: '2024-10-30', filedAt: '2024-10-22T15:48:00Z', acknowledgementNumber: 'SRN-F98765432', filedBy: 'Rajesh Sharma' })
].filter((c): c is ComplianceItem => c !== null);

SAMPLE_COMPLIANCES.push(...COMPLETED_HISTORY);
