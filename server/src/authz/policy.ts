/**
 * The role → permission policy is defined once, in the client file below, and imported here, so the browser
 * (which only hides things) and the server (which enforces) cannot drift. A snapshot test pins the table.
 */
export {
  ALL_PERMISSION_KEYS,
  PERMISSION_LABEL,
  ROLE_LABEL,
  checkMemberRemoval,
  checkRoleChange,
  maskIdentifier,
  permissionsForRole,
  roleHasPermission,
  roleLabel,
} from '../../../src/services/accessControl.js';
export type { Permission, UserRole } from '../../../src/types/index.js';
