import type { GovernmentNotice } from '../../types';

const BIZ = 'biz_sharma_eng_01';

/**
 * Demo notices, dated around the demo reference date (9 May 2025) so the deadline
 * states are all represented: action required, overdue, new, responded and closed.
 */
export const SAMPLE_NOTICES: GovernmentNotice[] = [
  {
    id: 'ntc_gst_asmt10_mar25',
    businessId: BIZ,
    referenceNumber: 'ZD2704250178341',
    authority: 'GST',
    category: 'SCRUTINY',
    title: 'GST scrutiny notice (ASMT-10): ITC difference for March 2025',
    noticeDate: '2025-04-24',
    receivedDate: '2025-04-26',
    responseDeadline: '2025-05-24',
    status: 'ACTION_REQUIRED',
    relatedComplianceId: 'cmp_asmt10_notice',
    periodLabel: 'March 2025',
    amountInvolved: 42600,
    summary: 'Officer states ITC claimed in GSTR-3B for March 2025 is higher than eligible ITC in GSTR-2B by ₹42,600 and asks for an explanation or correction. Reply is to be filed in Form ASMT-11 on the GST portal.',
    portalUrl: 'https://services.gst.gov.in',
    attachments: [
      {
        id: 'att_asmt10_copy', kind: 'NOTICE_COPY', name: 'GST_Notice_ASMT10_March2025.pdf',
        sizeLabel: '312 KB', format: 'PDF', addedBy: 'Rajesh Sharma', addedAt: '2025-04-26T10:15:00Z'
      }
    ],
    timeline: [
      { id: 'tl_asmt10_1', type: 'CREATED', text: 'Notice recorded from the GST portal notices tab.', at: '2025-04-26T10:15:00Z', by: 'Rajesh Sharma' },
      { id: 'tl_asmt10_2', type: 'STATUS_CHANGE', text: 'Reply needed. Deadline is 30 days from the notice date.', at: '2025-04-26T10:20:00Z', by: 'Rajesh Sharma', fromStatus: 'NEW', toStatus: 'ACTION_REQUIRED' },
      { id: 'tl_asmt10_3', type: 'ACTION_TAKEN', text: 'Asked accounts to prepare a vendor-wise ITC comparison for March 2025.', at: '2025-04-28T09:00:00Z', by: 'Rajesh Sharma' },
      { id: 'tl_asmt10_4', type: 'NOTE', text: 'CA Kulkarni to review the comparison before we reply.', at: '2025-05-02T15:30:00Z', by: 'Kavita Menon' }
    ],
    createdBy: 'Rajesh Sharma',
    createdAt: '2025-04-26T10:15:00Z',
    updatedAt: '2025-05-02T15:30:00Z'
  },
  {
    id: 'ntc_it_143_1_intimation',
    businessId: BIZ,
    referenceNumber: 'CPC/2425/A2/1934871',
    authority: 'INCOME_TAX',
    category: 'INTIMATION',
    title: 'Income tax intimation u/s 143(1): TDS credit mismatch, AY 2024-25',
    noticeDate: '2025-03-28',
    receivedDate: '2025-03-29',
    responseDeadline: '2025-04-27',
    status: 'UNDER_REVIEW',
    periodLabel: 'AY 2024-25',
    amountInvolved: 6200,
    summary: 'Intimation shows TDS credit claimed is ₹6,200 higher than credit reflected in Form 26AS. Options given: agree, or disagree and respond online within 30 days.',
    portalUrl: 'https://www.incometax.gov.in',
    attachments: [
      { id: 'att_it143_copy', kind: 'NOTICE_COPY', name: 'CPC_Intimation_143_1_AY2024-25.pdf', sizeLabel: '198 KB', format: 'PDF', addedBy: 'Kavita Menon', addedAt: '2025-03-30T11:00:00Z' }
    ],
    timeline: [
      { id: 'tl_it143_1', type: 'CREATED', text: 'Notice recorded.', at: '2025-03-30T11:00:00Z', by: 'Kavita Menon' },
      { id: 'tl_it143_2', type: 'STATUS_CHANGE', text: 'Checking Form 26AS against our TDS certificates.', at: '2025-03-31T09:30:00Z', by: 'Kavita Menon', fromStatus: 'NEW', toStatus: 'UNDER_REVIEW' },
      { id: 'tl_it143_3', type: 'NOTE', text: 'One customer certificate (Form 16A) is still awaited, which may explain the gap.', at: '2025-04-10T14:00:00Z', by: 'Kavita Menon' }
    ],
    createdBy: 'Kavita Menon',
    createdAt: '2025-03-30T11:00:00Z',
    updatedAt: '2025-04-10T14:00:00Z'
  },
  {
    id: 'ntc_tds_234e_default',
    businessId: BIZ,
    referenceNumber: 'TRACES-DEF-2025-0088',
    authority: 'TDS',
    category: 'DEFAULT_LISTING',
    title: 'TRACES default listing: late filing fee u/s 234E, Q3 FY 2024-25',
    noticeDate: '2025-05-02',
    receivedDate: '2025-05-05',
    responseDeadline: '2025-06-01',
    status: 'NEW',
    periodLabel: 'Q3 FY 2024-25',
    amountInvolved: 4800,
    summary: 'TRACES shows a default of ₹4,800 (fee for late filing of the Q3 TDS statement). Correction or payment is requested.',
    portalUrl: 'https://www.tdscpc.gov.in',
    attachments: [],
    timeline: [
      { id: 'tl_tds234e_1', type: 'CREATED', text: 'Noticed while checking the TRACES default summary.', at: '2025-05-05T12:10:00Z', by: 'Kavita Menon' }
    ],
    createdBy: 'Kavita Menon',
    createdAt: '2025-05-05T12:10:00Z',
    updatedAt: '2025-05-05T12:10:00Z'
  },
  {
    id: 'ntc_epfo_ecr_query',
    businessId: BIZ,
    referenceNumber: 'EPFO/PUN/ECR/2025/00412',
    authority: 'EPFO',
    category: 'INFORMATION_REQUEST',
    title: 'EPFO query: ECR wage difference for February 2025',
    noticeDate: '2025-04-10',
    receivedDate: '2025-04-11',
    responseDeadline: '2025-04-20',
    status: 'RESPONDED',
    periodLabel: 'February 2025',
    summary: 'EPFO asked for an explanation of a wage difference between the February ECR and the previous month.',
    portalUrl: 'https://unifiedportal-mem.epfindia.gov.in',
    attachments: [
      { id: 'att_epfo_copy', kind: 'NOTICE_COPY', name: 'EPFO_Query_ECR_Feb2025.pdf', sizeLabel: '96 KB', format: 'PDF', addedBy: 'Kavita Menon', addedAt: '2025-04-11T09:00:00Z' },
      { id: 'att_epfo_reply', kind: 'REPLY_DRAFT', name: 'Reply_ECR_Wage_Difference.docx', sizeLabel: '41 KB', format: 'DOCX', addedBy: 'Kavita Menon', addedAt: '2025-04-17T16:00:00Z' },
      { id: 'att_epfo_ack', kind: 'ACKNOWLEDGEMENT', name: 'EPFO_Reply_Acknowledgement.pdf', sizeLabel: '58 KB', format: 'PDF', addedBy: 'Kavita Menon', addedAt: '2025-04-18T10:05:00Z' }
    ],
    timeline: [
      { id: 'tl_epfo_1', type: 'CREATED', text: 'Notice recorded.', at: '2025-04-11T09:00:00Z', by: 'Kavita Menon' },
      { id: 'tl_epfo_2', type: 'ACTION_TAKEN', text: 'Wage difference caused by two mid-month joiners; prepared explanation with the joining letters.', at: '2025-04-17T16:00:00Z', by: 'Kavita Menon' },
      { id: 'tl_epfo_3', type: 'STATUS_CHANGE', text: 'Reply submitted by Kavita on the EPFO portal. Acknowledgement EPFO/ACK/98211 recorded by her.', at: '2025-04-18T10:05:00Z', by: 'Kavita Menon', fromStatus: 'UNDER_REVIEW', toStatus: 'RESPONDED' }
    ],
    responseRecordedAt: '2025-04-18',
    responseReference: 'EPFO/ACK/98211',
    createdBy: 'Kavita Menon',
    createdAt: '2025-04-11T09:00:00Z',
    updatedAt: '2025-04-18T10:05:00Z'
  },
  {
    id: 'ntc_mca_aoc4_latefee',
    businessId: BIZ,
    referenceNumber: 'ROC-PUN/ADJ/2024/771',
    authority: 'MCA_ROC',
    category: 'PENALTY',
    title: 'ROC notice: additional fee for delayed AOC-4, FY 2022-23',
    noticeDate: '2024-11-05',
    receivedDate: '2024-11-07',
    responseDeadline: '2024-12-05',
    status: 'CLOSED',
    periodLabel: 'FY 2022-23',
    amountInvolved: 12400,
    summary: 'ROC noted a delay in filing AOC-4 and asked for the additional fee to be paid.',
    attachments: [
      { id: 'att_roc_copy', kind: 'NOTICE_COPY', name: 'ROC_Notice_AOC4_FY2223.pdf', sizeLabel: '134 KB', format: 'PDF', addedBy: 'Rajesh Sharma', addedAt: '2024-11-07T10:00:00Z' },
      { id: 'att_roc_ack', kind: 'ACKNOWLEDGEMENT', name: 'MCA_Fee_Payment_Receipt.pdf', sizeLabel: '72 KB', format: 'PDF', addedBy: 'Rajesh Sharma', addedAt: '2024-11-20T15:00:00Z' }
    ],
    timeline: [
      { id: 'tl_roc_1', type: 'CREATED', text: 'Notice recorded.', at: '2024-11-07T10:00:00Z', by: 'Rajesh Sharma' },
      { id: 'tl_roc_2', type: 'ACTION_TAKEN', text: 'Paid the additional fee through the MCA portal with CA Kulkarni\'s help. Receipt attached.', at: '2024-11-20T15:00:00Z', by: 'Rajesh Sharma' },
      { id: 'tl_roc_3', type: 'STATUS_CHANGE', text: 'Closed: fee paid and receipt stored.', at: '2024-11-21T09:00:00Z', by: 'Rajesh Sharma', fromStatus: 'ACTION_REQUIRED', toStatus: 'CLOSED' }
    ],
    closedReason: 'Fee paid and receipt stored.',
    createdBy: 'Rajesh Sharma',
    createdAt: '2024-11-07T10:00:00Z',
    updatedAt: '2024-11-21T09:00:00Z'
  }
];
