import type { ComplianceStatus } from './compliance';
import type { RecordCategory } from './records';

export type SettingsSectionId =
  | 'account'
  | 'business'
  | 'users'
  | 'data-sources'
  | 'integrations'
  | 'records'
  | 'compliance'
  | 'privacy'
  | 'export'
  | 'sessions'
  | 'activity'
  | 'terms'
  | 'privacy-policy';

export interface RecordPreferences {
  /** Category the upload wizard opens on. */
  defaultUploadCategory: RecordCategory;
  /** Whether replaced (superseded) versions appear in the repository list. */
  showSupersededVersions: boolean;
}

export interface CompliancePreferences {
  defaultStatusFilter: 'ALL' | ComplianceStatus;
  hideNotApplicable: boolean;
  defaultCalendarRange: 'THIS_WEEK' | 'THIS_MONTH' | 'ALL_UPCOMING';
}

export interface PrivacyPreferences {
  /** When off, memberships with the External CA role are treated as having no access. */
  allowExternalProfessionalAccess: boolean;
}

export interface BusinessPreferences {
  records: RecordPreferences;
  compliance: CompliancePreferences;
  privacy: PrivacyPreferences;
}

export const DEFAULT_PREFERENCES: BusinessPreferences = {
  records: { defaultUploadCategory: 'BANK_RECORDS', showSupersededVersions: false },
  compliance: { defaultStatusFilter: 'ALL', hideNotApplicable: false, defaultCalendarRange: 'THIS_MONTH' },
  privacy: { allowExternalProfessionalAccess: true }
};

export type ExportDataset =
  | 'profile'
  | 'compliances'
  | 'records'
  | 'notices'
  | 'reconciliation'
  | 'members'
  | 'activity';
