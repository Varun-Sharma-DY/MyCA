import { NotificationItem, RecentActivityItem } from '../../types';

export const SAMPLE_RECENT_ACTIVITIES: RecentActivityItem[] = [
  {
    id: 'act_01',
    businessId: 'biz_sharma_eng_01',
    type: 'FILING',
    title: 'Filed Maharashtra PTRC Return',
    description: 'PTRC Form III-B for April 2025 filed successfully with Mahagst receipt.',
    timestamp: '2025-04-28T14:32:00Z',
    userFullName: 'Vikram Patil',
    acknowledgementNumber: 'MH-PTRC-2025-04-89214',
    complianceCode: 'PTRC-IIIB'
  },
  {
    id: 'act_02',
    businessId: 'biz_sharma_eng_01',
    type: 'PAYMENT',
    title: 'Paid GSTR-3B Cash Liability',
    description: 'Challan PMT-06 for ₹4,12,000 paid through HDFC Corporate Net Banking.',
    timestamp: '2025-04-19T11:15:00Z',
    userFullName: 'Vikram Patil',
    amount: 412000,
    acknowledgementNumber: 'CIN: 2504281920'
  },
  {
    id: 'act_03',
    businessId: 'biz_sharma_eng_01',
    type: 'FILING',
    title: 'Filed GSTR-3B for March 2025',
    description: 'Monthly summary return authenticated via Director Class-3 DSC.',
    timestamp: '2025-04-19T10:45:00Z',
    userFullName: 'Rajesh Sharma',
    acknowledgementNumber: 'AA2704250081290',
    complianceCode: 'GSTR-3B'
  },
  {
    id: 'act_04',
    businessId: 'biz_sharma_eng_01',
    type: 'DOCUMENT_UPLOAD',
    title: 'Uploaded Auditor Signed Balance Sheet',
    description: 'Audited Financial Statements for FY 23-24 attached with ICAI UDIN verification.',
    timestamp: '2025-04-16T16:20:00Z',
    userFullName: 'Anita Deshmukh, FCA'
  },
  {
    id: 'act_05',
    businessId: 'biz_sharma_eng_01',
    type: 'PAYMENT',
    title: 'Paid EPFO ECR Challan',
    description: 'EPF monthly contribution of ₹1,17,600 paid under TRRN 1012504001829.',
    timestamp: '2025-04-14T09:30:00Z',
    userFullName: 'Vikram Patil',
    amount: 117600
  }
];

export const SAMPLE_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_01',
    title: 'Immediate Action: TDS Payment Overdue',
    message: 'TDS Challan ITNS 281 for April deductions was due on 7th May. Interest @ 1.5%/month accrues under Section 201(1A).',
    type: 'URGENT',
    timestamp: '2025-05-08T09:00:00Z',
    read: false,
    link: 'COMPLIANCE'
  },
  {
    id: 'notif_02',
    title: 'GSTR-1 Due in 4 Days',
    message: 'Please review and reconcile 42 B2B invoices and 3 export shipping bills before 11th May.',
    type: 'DEADLINE',
    timestamp: '2025-05-07T10:00:00Z',
    read: false,
    link: 'COMPLIANCE'
  },
  {
    id: 'notif_03',
    title: 'EPFO ECR Due on 15th May',
    message: 'Attendance and wage records locked for 35 members. ECR file ready for validation.',
    type: 'DEADLINE',
    timestamp: '2025-05-06T15:00:00Z',
    read: true,
    link: 'COMPLIANCE'
  },
  {
    id: 'notif_04',
    title: 'GST Portal Advisory',
    message: 'Mandatory 2-Factor Authentication enabled for all taxpayers with turnover > ₹5 Crore on e-Way bill portal.',
    type: 'SYSTEM',
    timestamp: '2025-05-02T12:00:00Z',
    read: true
  }
];
