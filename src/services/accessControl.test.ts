import { describe, it, expect, beforeEach } from 'vitest';
import {
  ALL_PERMISSION_KEYS,
  ASSIGNABLE_ROLES,
  checkMemberRemoval,
  checkRoleChange,
  maskIdentifier,
  permissionsForRole,
  roleHasPermission
} from './accessControl';
import { resolveAccess } from './memberService';
import { PermissionDeniedError, requirePermission, can } from './authorization';
import { setSessionActor } from './sessionActor';
import type { BusinessMembership } from '../types';
import { SAMPLE_MEMBERS } from '../api/mockData/sampleMembers';

const member = (over: Partial<BusinessMembership>): BusinessMembership => ({
  id: 'm1', businessId: 'b1', email: 'a@x.in', fullName: 'A', role: 'EMPLOYEE', status: 'ACTIVE', ...over
});
const user = { id: 'u1', email: 'a@x.in', businessRoles: [] as any[] };

describe('role → permission policy', () => {
  it('gives owners everything', () => {
    expect(permissionsForRole('OWNER')).toEqual([...ALL_PERMISSION_KEYS]);
  });

  it('keeps financial data, reconciliation, integrations, audit, export and user admin away from employees', () => {
    for (const p of ['financials.view', 'reconciliation.resolve', 'integrations.view', 'audit.view', 'data.export', 'users.view', 'users.manage', 'business.view_identifiers', 'records.confirm_data'] as const) {
      expect(roleHasPermission('EMPLOYEE', p)).toBe(false);
    }
    expect(roleHasPermission('EMPLOYEE', 'records.upload')).toBe(true);
    expect(roleHasPermission('EMPLOYEE', 'compliance.view')).toBe(true);
  });

  it('lets an accountant run compliance but not administer users or the profile', () => {
    expect(roleHasPermission('FINANCE_ADMIN', 'reconciliation.resolve')).toBe(true);
    expect(roleHasPermission('FINANCE_ADMIN', 'compliance.record_completion')).toBe(true);
    expect(roleHasPermission('FINANCE_ADMIN', 'users.manage')).toBe(false);
    expect(roleHasPermission('FINANCE_ADMIN', 'business.edit_profile')).toBe(false);
    expect(roleHasPermission('FINANCE_ADMIN', 'settings.privacy')).toBe(false);
  });

  it('lets an external CA review and handle notices but not change filings, data or access', () => {
    expect(roleHasPermission('EXTERNAL_CA', 'notices.manage')).toBe(true);
    expect(roleHasPermission('EXTERNAL_CA', 'financials.view')).toBe(true);
    for (const p of ['compliance.record_completion', 'records.upload', 'reconciliation.resolve', 'users.manage', 'data.export', 'business.edit_profile'] as const) {
      expect(roleHasPermission('EXTERNAL_CA', p)).toBe(false);
    }
  });

  it('gives no role to a missing membership', () => {
    expect(permissionsForRole(null)).toEqual([]);
    expect(roleHasPermission(undefined, 'compliance.view')).toBe(false);
  });

  it('offers exactly the four requested roles for assignment', () => {
    expect(ASSIGNABLE_ROLES).toEqual(['OWNER', 'FINANCE_ADMIN', 'EMPLOYEE', 'EXTERNAL_CA']);
  });
});

describe('membership guards', () => {
  it('never allows the last active owner to be demoted, suspended or removed', () => {
    const owner = member({ id: 'o', role: 'OWNER' });
    const emp = member({ id: 'e', role: 'EMPLOYEE' });
    expect(checkRoleChange([owner, emp], owner, 'EMPLOYEE').allowed).toBe(false);
    expect(checkMemberRemoval([owner, emp], owner).allowed).toBe(false);
  });

  it('allows demoting an owner when another active owner exists', () => {
    const o1 = member({ id: 'o1', role: 'OWNER' });
    const o2 = member({ id: 'o2', role: 'OWNER' });
    expect(checkRoleChange([o1, o2], o1, 'FINANCE_ADMIN').allowed).toBe(true);
  });

  it('does not count a suspended owner as the safety net', () => {
    const o1 = member({ id: 'o1', role: 'OWNER' });
    const o2 = member({ id: 'o2', role: 'OWNER', status: 'SUSPENDED' });
    expect(checkRoleChange([o1, o2], o1, 'EMPLOYEE').allowed).toBe(false);
  });
});

describe('resolveAccess', () => {
  it('uses membership as the source of truth', () => {
    const a = resolveAccess({ ...user, businessRoles: [{ businessId: 'b1', role: 'OWNER' }] }, 'b1', [member({ role: 'EMPLOYEE' })]);
    expect(a).toEqual({ role: 'EMPLOYEE', status: 'ACTIVE' });
  });

  it('falls back to the user record only when the business has no membership row for them', () => {
    expect(resolveAccess({ ...user, businessRoles: [{ businessId: 'b1', role: 'OWNER' }] }, 'b1', []).role).toBe('OWNER');
    expect(resolveAccess(user, 'b1', []).status).toBe('NO_MEMBERSHIP');
  });

  it('denies suspended, removed and not-yet-accepted members with a reason', () => {
    for (const status of ['SUSPENDED', 'REMOVED', 'INVITED'] as const) {
      const a = resolveAccess(user, 'b1', [member({ status })]);
      expect(a.role).toBeNull();
      expect(a.reason).toBeTruthy();
    }
  });

  it('ends time-limited access after its end date', () => {
    const expired = resolveAccess(user, 'b1', [member({ role: 'EXTERNAL_CA', accessExpiresAt: '2025-01-01' })]);
    expect(expired.role).toBeNull();
    const active = resolveAccess(user, 'b1', [member({ role: 'EXTERNAL_CA', accessExpiresAt: '2025-12-31' })]);
    expect(active.role).toBe('EXTERNAL_CA');
  });

  it('honours the business setting that switches off external professionals', () => {
    const off = resolveAccess(user, 'b1', [member({ role: 'EXTERNAL_CA', accessExpiresAt: '2025-12-31' })], { allowExternalProfessionals: false });
    expect(off.role).toBeNull();
    const employee = resolveAccess(user, 'b1', [member({ role: 'EMPLOYEE' })], { allowExternalProfessionals: false });
    expect(employee.role).toBe('EMPLOYEE');
  });

  it('demo members cover all four roles and one pending invitation', () => {
    const roles = new Set(SAMPLE_MEMBERS.filter(m => m.status === 'ACTIVE').map(m => m.role));
    expect(roles).toEqual(new Set(['OWNER', 'FINANCE_ADMIN', 'EMPLOYEE', 'EXTERNAL_CA']));
    expect(SAMPLE_MEMBERS.some(m => m.status === 'INVITED')).toBe(true);
    expect(new Set(SAMPLE_MEMBERS.map(m => m.id)).size).toBe(SAMPLE_MEMBERS.length);
  });
});

describe('requirePermission', () => {
  beforeEach(() => setSessionActor(null));

  it('denies when nobody is signed in', () => {
    expect(() => requirePermission('compliance.view')).toThrow(PermissionDeniedError);
    expect(can('compliance.view')).toBe(false);
  });

  it('allows and denies by the acting role, naming the role in the message', () => {
    setSessionActor({ userId: 'u', name: 'Emp', role: 'EMPLOYEE', businessId: 'b1' });
    expect(() => requirePermission('records.upload')).not.toThrow();
    expect(() => requirePermission('users.manage')).toThrow(/Employee/);
  });
});

describe('maskIdentifier', () => {
  it('keeps only the last four characters', () => {
    expect(maskIdentifier('27AAACS8921K1Z5')).toMatch(/^•+1Z5$|1Z5$/);
    expect(maskIdentifier('27AAACS8921K1Z5').endsWith('K1Z5')).toBe(true);
    expect(maskIdentifier('27AAACS8921K1Z5')).not.toContain('27AAACS');
    expect(maskIdentifier('AB')).toBe('••••');
    expect(maskIdentifier(undefined)).toBe('—');
  });
});
