import React from 'react';
import type { Permission } from '../../../types';
import { usePermissions } from '../../../context/PermissionContext';

/** Explains, in place, why a workflow action is unavailable to the signed-in role. Renders nothing when allowed. */
export const RoleLimitNote: React.FC<{ permission: Permission; action: string }> = ({ permission, action }) => {
  const { can, roleLabel } = usePermissions();
  if (can(permission)) return null;
  return (
    <p role="note" className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
      Your role ({roleLabel}) can read this workflow but cannot {action}. Ask a colleague with the right access to do this step.
    </p>
  );
};

export function useCan(permission: Permission): boolean {
  return usePermissions().can(permission);
}
