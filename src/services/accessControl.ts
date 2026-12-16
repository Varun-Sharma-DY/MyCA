import type { BusinessMembership, Permission, UserRole } from '../types';

/**
 * Role → permission policy. This is the single definition of who may do what.
 *
 * Enforcement note: this runs in the browser so the UI can hide or disable
 * things and services can fail fast. It is NOT a security boundary. In
 * production the backend must apply the same policy to every API call and
 * check business ownership/membership server-side; this table is written so it
 * can be lifted into that backend (or into Postgres row-level-security
 * policies) unchanged.
 */
const ALL_PERMISSIONS: Permission[] = [
  'compliance.view',
  'compliance.record_completion',
  'compliance.escalate',
  'records.view',
  'records.upload',
  'records.confirm_data',
  'financials.view',
  'reconciliation.resolve',
  'notices.view',
  'notices.manage',
  'integrations.view',
  'integrations.manage',
  'business.view_identifiers',
  'business.edit_profile',
  'users.view',
  'users.manage',
  'audit.view',
  'data.export',
  'settings.preferences',
  'settings.privacy'
];

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  OWNER: ALL_PERMISSIONS,
  FINANCE_ADMIN: [
    'compliance.view', 'compliance.record_completion', 'compliance.escalate',
    'records.view', 'records.upload', 'records.confirm_data', 'financials.view', 'reconciliation.resolve',
    'notices.view', 'notices.manage',
    'integrations.view', 'integrations.manage',
    'business.view_identifiers', 'users.view', 'audit.view', 'data.export', 'settings.preferences'
  ],
  EMPLOYEE: ['compliance.view', 'records.view', 'records.upload', 'notices.view'],
  EXTERNAL_CA: [
    'compliance.view', 'compliance.escalate',
    'records.view', 'financials.view',
    'notices.view', 'notices.manage',
    'integrations.view', 'business.view_identifiers', 'audit.view'
  ],
  COMPLIANCE_OFFICER: [
    'compliance.view', 'compliance.record_completion', 'compliance.escalate',
    'records.view', 'records.upload', 'records.confirm_data', 'financials.view', 'reconciliation.resolve',
    'notices.view', 'notices.manage', 'business.view_identifiers', 'audit.view', 'settings.preferences'
  ],
  AUDITOR: [
    'compliance.view', 'records.view', 'financials.view', 'notices.view',
    'integrations.view', 'business.view_identifiers', 'audit.view'
  ]
};

export const ROLE_LABEL: Record<UserRole, string> = {
  OWNER: 'Owner / Admin',
  FINANCE_ADMIN: 'Accountant / Finance',
  EMPLOYEE: 'Employee',
  EXTERNAL_CA: 'External CA / Professional',
  COMPLIANCE_OFFICER: 'Compliance Officer',
  AUDITOR: 'Auditor (read-only)'
};

export const ROLE_DESCRIPTION: Record<UserRole, string> = {
  OWNER: 'Full control of the business, including users, privacy settings, data export and profile changes.',
  FINANCE_ADMIN: 'Runs day-to-day compliance: uploads and confirms records, resolves reconciliation items, manages notices and accounting connections. Cannot manage users or change the business profile.',
  EMPLOYEE: 'Sees the compliance schedule and can upload records. Cannot see financial data or reconciliation, confirm extracted values, or change anything about access.',
  EXTERNAL_CA: 'A professional outside the business. Can review compliance, records and financial data and work on notices. Cannot record completions, change data, or manage access. Access is time-limited.',
  COMPLIANCE_OFFICER: 'Handles compliance workflows, records and notices. Cannot manage users or integrations.',
  AUDITOR: 'Read-only view of compliance, records, financial data and the activity history.'
};

/** Roles an owner can hand out. COMPLIANCE_OFFICER and AUDITOR remain valid for existing data. */
export const ASSIGNABLE_ROLES: UserRole[] = ['OWNER', 'FINANCE_ADMIN', 'EMPLOYEE', 'EXTERNAL_CA'];

export const PERMISSION_LABEL: Record<Permission, string> = {
  'compliance.view': 'View compliance obligations',
  'compliance.record_completion': 'Record a completed filing',
  'compliance.escalate': 'Prepare professional-assistance handoffs',
  'records.view': 'View business records',
  'records.upload': 'Upload records',
  'records.confirm_data': 'Confirm, correct or reject extracted values',
  'financials.view': 'View financial data and reconciliation',
  'reconciliation.resolve': 'Record reconciliation decisions',
  'notices.view': 'View government notices',
  'notices.manage': 'Record and manage notices',
  'integrations.view': 'View accounting connections',
  'integrations.manage': 'Connect or change accounting integrations',
  'business.view_identifiers': 'See PAN, GSTIN and account identifiers in full',
  'business.edit_profile': 'Edit the business profile',
  'users.view': 'See who has access',
  'users.manage': 'Invite users and change roles',
  'audit.view': 'View the activity history',
  'data.export': 'Export business data',
  'settings.preferences': 'Change record and compliance preferences',
  'settings.privacy': 'Change privacy and security settings'
};

export const ALL_PERMISSION_KEYS: readonly Permission[] = ALL_PERMISSIONS;

export function permissionsForRole(role: UserRole | null | undefined): Permission[] {
  return role ? ROLE_PERMISSIONS[role] ?? [] : [];
}

export function roleHasPermission(role: UserRole | null | undefined, permission: Permission): boolean {
  return permissionsForRole(role).includes(permission);
}

export function roleLabel(role: UserRole | null | undefined): string {
  return role ? ROLE_LABEL[role] : 'No access';
}

/** Which role is missing when something is denied — used to word "ask your owner" messages. */
export function rolesWithPermission(permission: Permission): UserRole[] {
  return (Object.keys(ROLE_PERMISSIONS) as UserRole[]).filter(r => ROLE_PERMISSIONS[r].includes(permission));
}

export interface RoleChangeCheck {
  allowed: boolean;
  reason?: string;
}

/** Guards role changes so a business can never be left without an active owner. */
export function checkRoleChange(
  members: BusinessMembership[],
  target: BusinessMembership,
  newRole: UserRole
): RoleChangeCheck {
  if (target.role === newRole) return { allowed: false, reason: 'That is already their role.' };
  if (target.role === 'OWNER' && newRole !== 'OWNER') {
    const otherOwners = members.filter(m => m.id !== target.id && m.role === 'OWNER' && m.status === 'ACTIVE');
    if (otherOwners.length === 0) {
      return { allowed: false, reason: 'A business must keep at least one active owner. Make someone else an owner first.' };
    }
  }
  return { allowed: true };
}

/** Same guard for suspending or removing a member. */
export function checkMemberRemoval(members: BusinessMembership[], target: BusinessMembership): RoleChangeCheck {
  if (target.role === 'OWNER') {
    const otherOwners = members.filter(m => m.id !== target.id && m.role === 'OWNER' && m.status === 'ACTIVE');
    if (otherOwners.length === 0) {
      return { allowed: false, reason: 'The only active owner cannot be suspended or removed.' };
    }
  }
  return { allowed: true };
}

/** Masks all but the last four characters of an identifier for roles that may not see it in full. */
export function maskIdentifier(value: string | undefined | null): string {
  if (!value) return '—';
  if (value.length <= 4) return '••••';
  return `${'•'.repeat(Math.min(value.length - 4, 10))}${value.slice(-4)}`;
}
