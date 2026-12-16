import type {
  AuditLogEntry,
  BusinessMembership,
  BusinessPreferences,
  GovernmentNotice
} from '../types';

/**
 * Data-access contracts for the operational entities. The localStorage repositories
 * in this folder implement them today; a Supabase/PostgreSQL or REST implementation
 * only has to satisfy the same interfaces. Services depend on these shapes, never on
 * storage details.
 *
 * Backend responsibilities (not enforced by the browser):
 *  - authenticate every request and derive the acting user from the session;
 *  - check the user's active membership of `businessId` on every call (business ownership);
 *  - apply the role → permission policy in services/accessControl.ts;
 *  - make AuditRepository append-only (INSERT-only grants, no UPDATE/DELETE) and assign
 *    `sequence`/`prevHash`/`hash` transactionally per business.
 */

export interface AuditRepository {
  /** All entries for a business, oldest first. */
  listByBusiness(businessId: string): Promise<AuditLogEntry[]>;
  /** Appends one entry. There is deliberately no update or delete. */
  append(entry: AuditLogEntry): Promise<void>;
}

export interface NoticeRepository {
  listByBusiness(businessId: string): Promise<GovernmentNotice[]>;
  getById(id: string): Promise<GovernmentNotice | undefined>;
  /** Insert or replace the whole notice (attachments and timeline are only ever appended by the service). */
  save(notice: GovernmentNotice): Promise<void>;
}

export interface MemberRepository {
  listByBusiness(businessId: string): Promise<BusinessMembership[]>;
  /** Insert or replace. Members are never deleted; removal is a status change. */
  save(member: BusinessMembership): Promise<void>;
}

export interface SettingsRepository {
  getPreferences(businessId: string): Promise<BusinessPreferences>;
  savePreferences(businessId: string, prefs: BusinessPreferences): Promise<void>;
}
