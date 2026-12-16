import type { Permission } from '../types';
import { PERMISSION_LABEL, roleHasPermission, roleLabel } from './accessControl';
import { getSessionActor } from './sessionActor';

export class PermissionDeniedError extends Error {
  readonly permission: Permission;
  constructor(permission: Permission, roleName: string) {
    super(`Your role (${roleName}) does not allow this: ${PERMISSION_LABEL[permission].toLowerCase()}. Ask a business owner if you need access.`);
    this.name = 'PermissionDeniedError';
    this.permission = permission;
  }
}

type DenialListener = (permission: Permission) => void;
let onDenied: DenialListener | null = null;

/** Lets the audit layer record denials without authorization importing it (avoids a cycle). */
export function setDenialListener(listener: DenialListener | null): void {
  onDenied = listener;
}

export function can(permission: Permission): boolean {
  const actor = getSessionActor();
  return !!actor && roleHasPermission(actor.role, permission);
}

/** Throws PermissionDeniedError unless the signed-in actor's role includes `permission`. */
export function requirePermission(permission: Permission): void {
  const actor = getSessionActor();
  if (actor && roleHasPermission(actor.role, permission)) return;
  onDenied?.(permission);
  throw new PermissionDeniedError(permission, roleLabel(actor?.role));
}
