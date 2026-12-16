export type NoticeStatus = 'NEW' | 'UNDER_REVIEW' | 'ACTION_REQUIRED' | 'RESPONDED' | 'CLOSED';

export type NoticeAuthority =
  | 'GST'
  | 'INCOME_TAX'
  | 'TDS'
  | 'MCA_ROC'
  | 'EPFO'
  | 'ESIC'
  | 'PROFESSIONAL_TAX'
  | 'OTHER';

export type NoticeCategory =
  | 'SCRUTINY'
  | 'DEMAND'
  | 'SHOW_CAUSE'
  | 'PENALTY'
  | 'ASSESSMENT_ORDER'
  | 'INFORMATION_REQUEST'
  | 'INTIMATION'
  | 'DEFAULT_LISTING'
  | 'OTHER';

export type NoticeAttachmentKind = 'NOTICE_COPY' | 'REPLY_DRAFT' | 'SUPPORTING_EVIDENCE' | 'ACKNOWLEDGEMENT';

/** Attachments are append-only: a replacement is a new attachment that points at the one it supersedes. */
export interface NoticeAttachment {
  id: string;
  kind: NoticeAttachmentKind;
  name: string;
  sizeLabel?: string;
  format?: string;
  /** Set when the document is an existing Business Record (reused, not copied). */
  recordId?: string;
  supersedesId?: string;
  note?: string;
  addedBy: string;
  addedAt: string;
}

export type NoticeTimelineType =
  | 'CREATED'
  | 'NOTE'
  | 'ACTION_TAKEN'
  | 'STATUS_CHANGE'
  | 'DEADLINE_CHANGED'
  | 'DOCUMENT_ADDED'
  | 'HANDOFF_PREPARED'
  | 'HANDOFF_SHARED';

export interface NoticeTimelineEntry {
  id: string;
  type: NoticeTimelineType;
  text: string;
  at: string;
  by: string;
  fromStatus?: NoticeStatus;
  toStatus?: NoticeStatus;
}

export interface GovernmentNotice {
  id: string;
  businessId: string;
  referenceNumber: string;
  authority: NoticeAuthority;
  category: NoticeCategory;
  title: string;
  /** Date printed on the notice. */
  noticeDate: string;
  receivedDate?: string;
  responseDeadline?: string;
  status: NoticeStatus;
  relatedComplianceId?: string;
  /** Period the notice is about, as free text ("March 2025"). */
  periodLabel?: string;
  amountInvolved?: number;
  /** What the notice says, in the user's own words. This is user-entered, not verified. */
  summary: string;
  portalUrl?: string;
  attachments: NoticeAttachment[];
  timeline: NoticeTimelineEntry[];
  responseRecordedAt?: string;
  responseReference?: string;
  closedReason?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export type NoticeDeadlineState = 'NONE' | 'OVERDUE' | 'DUE_TODAY' | 'DUE_SOON' | 'UPCOMING' | 'MET' | 'CLOSED';

export interface NoticeDeadlineInfo {
  state: NoticeDeadlineState;
  /** Negative when overdue. Undefined when there is no deadline. */
  daysRemaining?: number;
  headline: string;
  detail?: string;
}

export interface NoticeExplanationSection {
  heading: string;
  points: string[];
}

export interface NoticeExplanationSource {
  topic: string;
  acts: string[];
}

/** MyCA's explanation of a notice. Always an AI-generated interpretation, never advice. */
export interface NoticeExplanation {
  generatedFrom: 'KNOWLEDGE_BASE' | 'GENERAL_GUIDANCE_ONLY';
  sections: NoticeExplanationSection[];
  sources: NoticeExplanationSource[];
  professional: { level: 'OPTIONAL' | 'RECOMMENDED' | 'STRONGLY_RECOMMENDED'; reasons: string[] };
  /** Facts MyCA relied on from elsewhere in the app (related compliance, open discrepancies). */
  factsUsed: string[];
  disclaimer: string;
}

export interface NoticeSummary {
  total: number;
  open: number;
  actionRequired: number;
  overdue: number;
  dueWithin7Days: number;
}
