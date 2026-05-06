import {
  hasPermission as sharedHasPermission,
  rolePermissions,
  type Permission,
  type Role
} from '@copiloto/shared';

export { rolePermissions, type Permission, type Role };

export function hasPermission(role: Role, permission: Permission): boolean {
  return sharedHasPermission(role, permission);
}
