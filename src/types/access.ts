import type { UserRole } from './business';

/** Every gated capability in the app. Roles map to sets of these (see services/accessControl.ts). */
export type Permission =
  | 'compliance.view'
  | 'compliance.record_completion'
  | 'compliance.escalate'
  | 'records.view'
  | 'records.upload'
  | 'records.confirm_data'
  | 'financials.view'
  | 'reconciliation.resolve'
  | 'notices.view'
  | 'notices.manage'
  | 'integrations.view'
  | 'integrations.manage'
  | 'business.view_identifiers'
  | 'business.edit_profile'
  | 'users.view'
  | 'users.manage'
  | 'audit.view'
  | 'data.export'
  | 'settings.preferences'
  | 'settings.privacy';

export type MemberStatus = 'ACTIVE' | 'INVITED' | 'SUSPENDED' | 'REMOVED';

/**
 * One person's membership of one business. Membership rows are never deleted:
 * removal sets status REMOVED so the history of who had access stays intact.
 */
export interface BusinessMembership {
  id: string;
  businessId: string;
  /** Set once the invitee has an account; invited members are matched by email until then. */
  userId?: string;
  email: string;
  fullName: string;
  role: UserRole;
  status: MemberStatus;
  invitedBy?: string;
  invitedAt?: string;
  joinedAt?: string;
  /** External professionals get time-limited access. ISO date. */
  accessExpiresAt?: string;
  note?: string;
}

/** What the signed-in user may do in the active business right now. */
export interface AccessContext {
  role: UserRole | null;
  status: MemberStatus | 'NO_MEMBERSHIP';
  /** Why access is limited or absent, in plain words (shown in permission-denied states). */
  reason?: string;
}
