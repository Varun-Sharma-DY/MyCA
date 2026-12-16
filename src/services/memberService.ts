import type { AccessContext, BusinessMembership, User, UserRole } from '../types';
import { membersRepository } from '../repositories/membersRepository';
import { ASSIGNABLE_ROLES, ROLE_LABEL, checkMemberRemoval, checkRoleChange } from './accessControl';
import { requirePermission } from './authorization';
import { auditService } from './auditService';
import { getReferenceDate } from './clock';
import { getSessionActor } from './sessionActor';
import { newId } from '../utils/ids';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const memberEntity = (m: BusinessMembership) => ({ type: 'MEMBER' as const, id: m.id, label: `${m.fullName} (${m.email})` });

function isExpired(m: BusinessMembership): boolean {
  return !!m.accessExpiresAt && new Date(m.accessExpiresAt) < getReferenceDate();
}

/**
 * Works out what the signed-in user may do in a business. Membership is the source of
 * truth; the role stored on the user record is only a fallback for businesses that have
 * no membership rows yet (e.g. a business the user just created).
 */
export function resolveAccess(
  user: Pick<User, 'id' | 'email' | 'businessRoles'>,
  businessId: string,
  members: BusinessMembership[],
  opts: { allowExternalProfessionals: boolean } = { allowExternalProfessionals: true }
): AccessContext {
  const email = user.email.toLowerCase();
  const m = members.find(x => x.userId === user.id || x.email.toLowerCase() === email);

  if (!m) {
    const fallback = user.businessRoles.find(r => r.businessId === businessId);
    return fallback
      ? { role: fallback.role, status: 'ACTIVE' }
      : { role: null, status: 'NO_MEMBERSHIP', reason: 'You are not a member of this business.' };
  }
  if (m.status === 'SUSPENDED') return { role: null, status: 'SUSPENDED', reason: 'Your access to this business has been suspended by an owner.' };
  if (m.status === 'REMOVED') return { role: null, status: 'REMOVED', reason: 'You no longer have access to this business.' };
  if (m.status === 'INVITED') return { role: null, status: 'INVITED', reason: 'Your invitation has not been accepted yet.' };
  if (isExpired(m)) return { role: null, status: 'SUSPENDED', reason: `Your time-limited access ended on ${m.accessExpiresAt}. Ask an owner to extend it.` };
  if (m.role === 'EXTERNAL_CA' && !opts.allowExternalProfessionals) {
    return { role: null, status: 'SUSPENDED', reason: 'This business has turned off access for external professionals.' };
  }
  return { role: m.role, status: 'ACTIVE' };
}

export const memberService = {
  async getMembers(businessId: string): Promise<BusinessMembership[]> {
    return membersRepository.listByBusiness(businessId);
  },

  /**
   * "Invites" a person. MyCA does not send email in this build: the membership is recorded
   * as INVITED and becomes usable once the person signs in with that address.
   */
  async invite(input: { businessId: string; email: string; fullName: string; role: UserRole; accessExpiresAt?: string; note?: string }): Promise<BusinessMembership> {
    requirePermission('users.manage');
    const email = input.email.trim().toLowerCase();
    if (!EMAIL.test(email)) throw new Error('Enter a valid email address.');
    if (!input.fullName.trim()) throw new Error('Enter the person\'s name.');
    if (!ASSIGNABLE_ROLES.includes(input.role)) throw new Error('Choose a role from the list.');
    if (input.role === 'EXTERNAL_CA' && !input.accessExpiresAt) throw new Error('External professionals need an access end date.');

    const existing = (await membersRepository.listByBusiness(input.businessId)).find(m => m.email.toLowerCase() === email && m.status !== 'REMOVED');
    if (existing) throw new Error('This person already has access or a pending invitation.');

    const actor = getSessionActor();
    const member: BusinessMembership = {
      id: newId('mem'),
      businessId: input.businessId,
      email,
      fullName: input.fullName.trim(),
      role: input.role,
      status: 'INVITED',
      invitedBy: actor?.name,
      invitedAt: new Date().toISOString(),
      accessExpiresAt: input.accessExpiresAt,
      note: input.note?.trim() || undefined
    };
    await membersRepository.save(member);
    await auditService.recordQuietly({
      businessId: input.businessId,
      action: 'MEMBER_INVITED',
      entity: memberEntity(member),
      summary: `Invited ${member.fullName} as ${ROLE_LABEL[member.role]}.`,
      previousValue: null,
      newValue: { role: member.role, status: 'INVITED', accessExpiresAt: member.accessExpiresAt ?? null },
      context: 'Settings → Users & Access'
    });
    return member;
  },

  /** Called when an invited person signs in with the invited address: the invitation becomes active access. */
  async acceptInvitation(user: Pick<User, 'id' | 'email' | 'fullName'>, businessId: string): Promise<BusinessMembership | undefined> {
    const members = await membersRepository.listByBusiness(businessId);
    const m = members.find(x => x.status === 'INVITED' && x.email.toLowerCase() === user.email.toLowerCase());
    if (!m) return undefined;
    const updated: BusinessMembership = { ...m, status: 'ACTIVE', userId: user.id, joinedAt: new Date().toISOString() };
    await membersRepository.save(updated);
    await auditService.recordQuietly({
      businessId,
      actor: { userId: user.id, name: user.fullName, role: updated.role },
      action: 'MEMBER_STATUS_CHANGED',
      entity: memberEntity(updated),
      summary: `${updated.fullName} accepted the invitation and joined as ${ROLE_LABEL[updated.role]}.`,
      previousValue: { status: 'INVITED' },
      newValue: { status: 'ACTIVE' },
      context: 'Sign-in'
    });
    return updated;
  },

  async changeRole(memberId: string, businessId: string, newRole: UserRole): Promise<BusinessMembership> {
    requirePermission('users.manage');
    if (!ASSIGNABLE_ROLES.includes(newRole)) throw new Error('Choose a role from the list.');
    const members = await membersRepository.listByBusiness(businessId);
    const target = members.find(m => m.id === memberId);
    if (!target) throw new Error('Member not found.');
    const check = checkRoleChange(members, target, newRole);
    if (!check.allowed) throw new Error(check.reason);

    const updated: BusinessMembership = { ...target, role: newRole };
    if (newRole === 'EXTERNAL_CA' && !updated.accessExpiresAt) throw new Error('Set an access end date before making someone an external professional.');
    await membersRepository.save(updated);
    await auditService.recordQuietly({
      businessId,
      action: 'MEMBER_ROLE_CHANGED',
      entity: memberEntity(updated),
      summary: `Changed ${updated.fullName}'s role from ${ROLE_LABEL[target.role]} to ${ROLE_LABEL[newRole]}.`,
      previousValue: { role: target.role },
      newValue: { role: newRole },
      context: 'Settings → Users & Access'
    });
    return updated;
  },

  async setAccessExpiry(memberId: string, businessId: string, accessExpiresAt: string | undefined): Promise<BusinessMembership> {
    requirePermission('users.manage');
    const members = await membersRepository.listByBusiness(businessId);
    const target = members.find(m => m.id === memberId);
    if (!target) throw new Error('Member not found.');
    const updated: BusinessMembership = { ...target, accessExpiresAt };
    await membersRepository.save(updated);
    await auditService.recordQuietly({
      businessId,
      action: 'MEMBER_STATUS_CHANGED',
      entity: memberEntity(updated),
      summary: `Changed access end date for ${updated.fullName}.`,
      previousValue: { accessExpiresAt: target.accessExpiresAt ?? null },
      newValue: { accessExpiresAt: accessExpiresAt ?? null },
      context: 'Settings → Users & Access'
    });
    return updated;
  },

  /** Suspend, reactivate or remove. Rows are kept so the history of who had access is never lost. */
  async setStatus(memberId: string, businessId: string, status: 'ACTIVE' | 'SUSPENDED' | 'REMOVED'): Promise<BusinessMembership> {
    requirePermission('users.manage');
    const members = await membersRepository.listByBusiness(businessId);
    const target = members.find(m => m.id === memberId);
    if (!target) throw new Error('Member not found.');
    if (status !== 'ACTIVE') {
      const check = checkMemberRemoval(members, target);
      if (!check.allowed) throw new Error(check.reason);
    }
    const updated: BusinessMembership = { ...target, status };
    await membersRepository.save(updated);
    const verb = status === 'ACTIVE' ? 'Reactivated' : status === 'SUSPENDED' ? 'Suspended' : 'Removed';
    await auditService.recordQuietly({
      businessId,
      action: 'MEMBER_STATUS_CHANGED',
      entity: memberEntity(updated),
      summary: `${verb} ${updated.fullName}'s access.`,
      previousValue: { status: target.status },
      newValue: { status },
      context: 'Settings → Users & Access'
    });
    return updated;
  }
};
