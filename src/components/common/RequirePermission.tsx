import React, { ReactNode } from 'react';
import type { Permission } from '../../types';
import { usePermissions } from '../../context/PermissionContext';
import { PermissionDeniedState } from './PermissionDeniedState';
import { PERMISSION_LABEL, ROLE_LABEL, rolesWithPermission } from '../../services/accessControl';

/** Human wording for "who can do this", used in every permission-denied message. */
export function deniedMessage(permission: Permission, roleName: string): string {
  const who = rolesWithPermission(permission).filter(r => r !== 'AUDITOR' && r !== 'COMPLIANCE_OFFICER').map(r => ROLE_LABEL[r]).join(', ');
  return `Your role (${roleName}) does not include “${PERMISSION_LABEL[permission].toLowerCase()}”. This is available to: ${who}. Ask a business owner if you need access.`;
}

interface Props {
  permission: Permission;
  children: ReactNode;
  /** Shown instead of the built-in denied state (e.g. to hide a control entirely, pass null). */
  fallback?: ReactNode;
  title?: string;
}

/** Renders children only when the signed-in role has the permission; otherwise the standard permission-denied state. */
export const RequirePermission: React.FC<Props> = ({ permission, children, fallback, title }) => {
  const { can, roleLabel } = usePermissions();
  if (can(permission)) return <>{children}</>;
  if (fallback !== undefined) return <>{fallback}</>;
  return <PermissionDeniedState title={title} message={deniedMessage(permission, roleLabel)} />;
};

/** Tooltip text for a control that is disabled because of the role. */
export function useDeniedHint(permission: Permission): string | undefined {
  const { can, roleLabel } = usePermissions();
  return can(permission) ? undefined : `Not available for your role (${roleLabel}).`;
}
