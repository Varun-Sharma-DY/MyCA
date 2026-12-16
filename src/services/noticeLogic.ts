import type {
  GovernmentNotice,
  NoticeAuthority,
  NoticeCategory,
  NoticeDeadlineInfo,
  NoticeStatus,
  NoticeSummary
} from '../types';
import { daysBetween, getReferenceDate } from './clock';

/** Pure notice rules: deadlines, allowed status changes, sorting and validation. No storage, no UI. */

export const NOTICE_STATUS_LABEL: Record<NoticeStatus, string> = {
  NEW: 'New',
  UNDER_REVIEW: 'Under review',
  ACTION_REQUIRED: 'Action required',
  RESPONDED: 'Responded',
  CLOSED: 'Closed'
};

export const NOTICE_AUTHORITY_LABEL: Record<NoticeAuthority, string> = {
  GST: 'GST (CBIC / GSTN)',
  INCOME_TAX: 'Income Tax',
  TDS: 'TDS / TRACES',
  MCA_ROC: 'MCA / ROC',
  EPFO: 'EPFO',
  ESIC: 'ESIC',
  PROFESSIONAL_TAX: 'Professional Tax',
  OTHER: 'Other authority'
};

export const NOTICE_CATEGORY_LABEL: Record<NoticeCategory, string> = {
  SCRUTINY: 'Scrutiny notice',
  DEMAND: 'Demand notice',
  SHOW_CAUSE: 'Show-cause notice',
  PENALTY: 'Penalty / fee notice',
  ASSESSMENT_ORDER: 'Assessment / adjudication order',
  INFORMATION_REQUEST: 'Information request',
  INTIMATION: 'Intimation',
  DEFAULT_LISTING: 'Default listing',
  OTHER: 'Other'
};

export const OPEN_STATUSES: NoticeStatus[] = ['NEW', 'UNDER_REVIEW', 'ACTION_REQUIRED'];

export const isOpenNotice = (n: Pick<GovernmentNotice, 'status'>): boolean => OPEN_STATUSES.includes(n.status);

const TRANSITIONS: Record<NoticeStatus, NoticeStatus[]> = {
  NEW: ['UNDER_REVIEW', 'ACTION_REQUIRED', 'CLOSED'],
  UNDER_REVIEW: ['ACTION_REQUIRED', 'RESPONDED', 'CLOSED'],
  ACTION_REQUIRED: ['UNDER_REVIEW', 'RESPONDED', 'CLOSED'],
  RESPONDED: ['ACTION_REQUIRED', 'UNDER_REVIEW', 'CLOSED'],
  CLOSED: ['UNDER_REVIEW']
};

export function allowedTransitions(from: NoticeStatus): NoticeStatus[] {
  return TRANSITIONS[from];
}

/** What the user must supply for a status change. Nothing changes state without an explanation. */
export function transitionRequirements(from: NoticeStatus, to: NoticeStatus): {
  needsNote: boolean;
  needsResponseDetails: boolean;
  prompt: string;
} {
  if (to === 'RESPONDED') {
    return {
      needsNote: true,
      needsResponseDetails: true,
      prompt: 'Record what you sent and where. MyCA does not submit replies. Enter the date and the acknowledgement or reference you received from the authority.'
    };
  }
  if (to === 'CLOSED') return { needsNote: true, needsResponseDetails: false, prompt: 'Why is this notice closed? For example "Fee paid", "Authority accepted reply", "Order received".' };
  if (from === 'CLOSED') return { needsNote: true, needsResponseDetails: false, prompt: 'Why are you reopening this notice?' };
  return { needsNote: false, needsResponseDetails: false, prompt: 'Add a note if useful.' };
}

export function validateTransition(from: NoticeStatus, to: NoticeStatus, input: { note?: string; responseDate?: string; responseReference?: string }): string | null {
  if (!TRANSITIONS[from].includes(to)) return `A ${NOTICE_STATUS_LABEL[from].toLowerCase()} notice cannot move to ${NOTICE_STATUS_LABEL[to].toLowerCase()}.`;
  const req = transitionRequirements(from, to);
  if (req.needsNote && !input.note?.trim()) return 'A note is required for this change.';
  if (req.needsResponseDetails) {
    if (!input.responseDate) return 'Enter the date the response was sent.';
    if (!input.responseReference?.trim()) return 'Enter the acknowledgement or reference number you received (or "none received").';
  }
  return null;
}

/** Deadline state for display. Days are counted from the app's reference date. */
export function getNoticeDeadline(n: Pick<GovernmentNotice, 'status' | 'responseDeadline' | 'responseRecordedAt'>, today: Date = getReferenceDate()): NoticeDeadlineInfo {
  if (n.status === 'CLOSED') return { state: 'CLOSED', headline: 'Closed' };
  if (n.status === 'RESPONDED') {
    if (n.responseDeadline && n.responseRecordedAt) {
      const late = daysBetween(n.responseDeadline, n.responseRecordedAt);
      return late <= 0
        ? { state: 'MET', headline: 'Responded on time', detail: `Reply recorded ${Math.abs(late)} day${Math.abs(late) === 1 ? '' : 's'} before the deadline.` }
        : { state: 'MET', headline: 'Responded after the deadline', detail: `Reply recorded ${late} day${late === 1 ? '' : 's'} after the deadline.` };
    }
    return { state: 'MET', headline: 'Responded' };
  }
  if (!n.responseDeadline) {
    return { state: 'NONE', headline: 'No deadline recorded', detail: 'Check the notice for a response date and add it here.' };
  }
  const days = daysBetween(today, n.responseDeadline);
  if (days < 0) return { state: 'OVERDUE', daysRemaining: days, headline: `Overdue by ${Math.abs(days)} day${Math.abs(days) === 1 ? '' : 's'}`, detail: 'The response date on the notice has passed.' };
  if (days === 0) return { state: 'DUE_TODAY', daysRemaining: 0, headline: 'Due today' };
  if (days <= 7) return { state: 'DUE_SOON', daysRemaining: days, headline: `${days} day${days === 1 ? '' : 's'} left` };
  return { state: 'UPCOMING', daysRemaining: days, headline: `${days} days left` };
}

const URGENCY: Record<string, number> = { OVERDUE: 0, DUE_TODAY: 1, DUE_SOON: 2, UPCOMING: 3, NONE: 4, MET: 5, CLOSED: 6 };

/** Most urgent first: overdue, then soonest deadline, then open-without-deadline, then finished notices. */
export function sortByUrgency(list: GovernmentNotice[], today: Date = getReferenceDate()): GovernmentNotice[] {
  return [...list].sort((a, b) => {
    const da = getNoticeDeadline(a, today);
    const db = getNoticeDeadline(b, today);
    const byState = URGENCY[da.state] - URGENCY[db.state];
    if (byState !== 0) return byState;
    return (da.daysRemaining ?? 9999) - (db.daysRemaining ?? 9999) || b.noticeDate.localeCompare(a.noticeDate);
  });
}

export function summarizeNotices(list: GovernmentNotice[], today: Date = getReferenceDate()): NoticeSummary {
  const open = list.filter(isOpenNotice);
  const states = open.map(n => getNoticeDeadline(n, today));
  return {
    total: list.length,
    open: open.length,
    actionRequired: list.filter(n => n.status === 'ACTION_REQUIRED').length,
    overdue: states.filter(s => s.state === 'OVERDUE').length,
    dueWithin7Days: states.filter(s => s.state === 'DUE_TODAY' || s.state === 'DUE_SOON').length
  };
}

export interface NoticeInput {
  referenceNumber: string;
  authority: NoticeAuthority;
  category: NoticeCategory;
  title: string;
  noticeDate: string;
  receivedDate?: string;
  responseDeadline?: string;
  relatedComplianceId?: string;
  periodLabel?: string;
  amountInvolved?: number;
  summary: string;
  portalUrl?: string;
}

export function validateNoticeInput(input: NoticeInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.referenceNumber.trim()) errors.referenceNumber = 'Enter the reference or notice number printed on the notice.';
  if (!input.title.trim()) errors.title = 'Give the notice a short title.';
  if (!input.noticeDate) errors.noticeDate = 'Enter the date printed on the notice.';
  if (input.noticeDate && input.responseDeadline && input.responseDeadline < input.noticeDate) {
    errors.responseDeadline = 'The response deadline cannot be before the notice date.';
  }
  if (input.receivedDate && input.noticeDate && input.receivedDate < input.noticeDate) {
    errors.receivedDate = 'Received date cannot be before the notice date.';
  }
  if (input.amountInvolved !== undefined && (Number.isNaN(input.amountInvolved) || input.amountInvolved < 0)) {
    errors.amountInvolved = 'Enter a valid amount.';
  }
  if (!input.summary.trim()) errors.summary = 'Describe what the notice asks for, in your own words.';
  return errors;
}
