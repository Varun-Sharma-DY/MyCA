import React, { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, ReactNode } from 'react';
import type { AccessContext, BusinessPreferences, Permission, UserRole } from '../types';
import { DEFAULT_PREFERENCES } from '../types';
import { useAuth } from './AuthContext';
import { useBusinessCore } from './business/BusinessCoreContext';
import { memberService, resolveAccess } from '../services/memberService';
import { settingsService } from '../services/settingsService';
import { PERMISSION_LABEL, roleHasPermission, roleLabel } from '../services/accessControl';
import { setSessionActor } from '../services/sessionActor';
import { setDenialListener } from '../services/authorization';
import { auditService } from '../services/auditService';

interface PermissionContextType {
  access: AccessContext;
  role: UserRole | null;
  roleLabel: string;
  /** True until the membership table has been read for the active business. */
  isResolving: boolean;
  preferences: BusinessPreferences;
  can: (permission: Permission) => boolean;
  /** Re-reads membership and preferences (after role or privacy changes). */
  refresh: () => Promise<void>;
}

const PermissionContext = createContext<PermissionContextType | undefined>(undefined);

/**
 * Resolves what the signed-in user may do in the active business (membership first, the
 * user-record role only as a fallback) and publishes it to services via the session actor.
 * UI reads it through usePermissions(); services enforce through requirePermission().
 */
export const PermissionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const { activeBusiness } = useBusinessCore();
  const businessId = activeBusiness?.id;

  const initial = useMemo<AccessContext>(
    () => (user && businessId ? resolveAccess(user, businessId, []) : { role: null, status: 'NO_MEMBERSHIP' }),
    [user, businessId]
  );
  const [resolved, setResolved] = useState<{ key: string; access: AccessContext } | null>(null);
  const [preferences, setPreferences] = useState<BusinessPreferences>(DEFAULT_PREFERENCES);

  const key = `${user?.id ?? ''}:${businessId ?? ''}`;
  const isResolving = !!user && !!businessId && resolved?.key !== key;
  const access = resolved?.key === key ? resolved.access : initial;

  const load = useCallback(async () => {
    if (!user || !businessId) return;
    // Publish the fallback role first so services called during load are attributed correctly.
    let members = await memberService.getMembers(businessId);
    const prefs = await settingsService.getPreferences(businessId);
    let next = resolveAccess(user, businessId, members, { allowExternalProfessionals: prefs.privacy.allowExternalProfessionalAccess });
    if (next.status === 'INVITED') {
      await memberService.acceptInvitation(user, businessId);
      members = await memberService.getMembers(businessId);
      next = resolveAccess(user, businessId, members, { allowExternalProfessionals: prefs.privacy.allowExternalProfessionalAccess });
    }
    setPreferences(prefs);
    setResolved({ key: `${user.id}:${businessId}`, access: next });
  }, [user, businessId]);

  useEffect(() => {
    load().catch(() => setResolved(user && businessId ? { key: `${user.id}:${businessId}`, access: initial } : null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [load]);

  // Layout effect: services must see the right actor before any child effect fires a request.
  useLayoutEffect(() => {
    if (user) {
      setSessionActor({ userId: user.id, name: user.fullName, email: user.email, role: access.role, businessId: businessId ?? null });
    } else {
      setSessionActor(null);
    }
  }, [user, access.role, businessId]);

  useEffect(() => {
    setDenialListener(permission => {
      void auditService.recordQuietly({
        action: 'PERMISSION_DENIED',
        entity: { type: 'SETTINGS', id: permission, label: PERMISSION_LABEL[permission] },
        summary: `Blocked: ${PERMISSION_LABEL[permission].toLowerCase()} is not allowed for this role.`,
        source: 'SYSTEM'
      });
    });
    return () => setDenialListener(null);
  }, []);

  const value = useMemo<PermissionContextType>(() => ({
    access,
    role: access.role,
    roleLabel: roleLabel(access.role),
    isResolving,
    preferences,
    can: permission => roleHasPermission(access.role, permission),
    refresh: load
  }), [access, isResolving, preferences, load]);

  return <PermissionContext.Provider value={value}>{children}</PermissionContext.Provider>;
};

export const usePermissions = (): PermissionContextType => {
  const ctx = useContext(PermissionContext);
  if (!ctx) throw new Error('usePermissions must be used within a PermissionProvider');
  return ctx;
};
