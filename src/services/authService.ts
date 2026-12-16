import { authRepository } from '../repositories/authRepository';
import { User, LoginCredentials, RegisterCredentials, UserRole } from '../types';
import { auditService } from './auditService';
import { getSessionActor } from './sessionActor';

export const authService = {
  async login(credentials: LoginCredentials): Promise<User> {
    const res = await authRepository.login(credentials);
    const user = res.data.user;
    if (user.currentBusinessId) {
      const role = user.businessRoles.find(r => r.businessId === user.currentBusinessId)?.role ?? null;
      await auditService.recordQuietly({
        businessId: user.currentBusinessId,
        actor: { userId: user.id, name: user.fullName, role },
        action: 'SESSION_SIGNED_IN',
        entity: { type: 'SESSION', id: user.id, label: user.email },
        summary: `${user.fullName} signed in.`,
        context: 'Sign-in'
      });
    }
    return user;
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    const res = await authRepository.register(credentials);
    return res.data.user;
  },

  async acceptTerms(termsVersion: string = '2025.1', privacyVersion: string = '2025.1'): Promise<User> {
    const res = await authRepository.acceptTerms(termsVersion, privacyVersion);
    return res.data.user;
  },

  async getCurrentSession(): Promise<User | null> {
    const res = await authRepository.getCurrentUser();
    return res.data;
  },

  /** Changes the signed-in person's own name/phone. Email is the login identity and is not editable here. */
  async updateAccount(updates: { fullName?: string; phone?: string }): Promise<User> {
    const before = await this.getCurrentSession();
    const res = await authRepository.updateAccount(updates);
    const user = res.data.user;
    const actor = getSessionActor();
    if (before && actor?.businessId) {
      const changed = (['fullName', 'phone'] as const).filter(k => (before[k] ?? '') !== (user[k] ?? ''));
      if (changed.length) {
        await auditService.recordQuietly({
          businessId: actor.businessId,
          action: 'ACCOUNT_UPDATED',
          entity: { type: 'USER', id: user.id, label: user.email },
          summary: `Updated own account details: ${changed.join(', ')}.`,
          previousValue: Object.fromEntries(changed.map(k => [k, before[k] ?? null])),
          newValue: Object.fromEntries(changed.map(k => [k, user[k] ?? null])),
          context: 'Settings → Account'
        });
      }
    }
    return user;
  },

  async forgotPassword(email: string): Promise<string> {
    const res = await authRepository.forgotPassword(email);
    return res.data.message;
  },

  async verifyEmail(code: string): Promise<boolean> {
    const res = await authRepository.verifyEmail(code);
    return res.data.verified;
  },

  async logout(): Promise<void> {
    const actor = getSessionActor();
    if (actor?.businessId) {
      await auditService.recordQuietly({
        businessId: actor.businessId,
        action: 'SESSION_SIGNED_OUT',
        entity: { type: 'SESSION', id: actor.userId, label: actor.email ?? actor.name },
        summary: `${actor.name} signed out.`,
        context: 'Sign-out'
      });
    }
    await authRepository.logout();
  },

  hasRole(user: User | null, businessId: string, allowedRoles: UserRole[]): boolean {
    if (!user) return false;
    const roleObj = user.businessRoles.find(r => r.businessId === businessId);
    if (!roleObj) return false;
    return allowedRoles.includes(roleObj.role);
  }
};
