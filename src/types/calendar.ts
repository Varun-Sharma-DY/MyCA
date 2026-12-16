import { ComplianceCategory, ComplianceStatus, Priority } from './compliance';

export interface CalendarDeadline {
  id: string;
  complianceId: string;
  businessId: string;
  title: string;
  code: string;
  category: ComplianceCategory;
  dueDate: string; // YYYY-MM-DD — the fixed statutory deadline, never moved by user preference
  daysRemaining: number; // negative = overdue
  frequency: string;
  status: ComplianceStatus;
  priority: Priority;
  hasGovernmentExtension?: boolean;
  originalDueDate?: string;
  extensionNoticeRef?: string;
  statutoryAuthority: string;
  /**
   * The user's preferred cadence for collecting source records ahead of this
   * statutory deadline (e.g. "Weekly, every Monday"). Always shown separately
   * from `dueDate`/`frequency`, which are fixed by law and never editable here.
   */
  recordCollectionCadence?: string;
  isRecurring?: boolean;
  nextOccurrenceDate?: string;
}

export type CalendarFilterRange = 'TODAY' | 'THIS_WEEK' | 'THIS_MONTH' | 'ALL_UPCOMING';
