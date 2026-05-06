import { hasPermission as sharedHasPermission, rolePermissions } from '@copiloto/shared';
export { rolePermissions };
export function hasPermission(role, permission) {
    return sharedHasPermission(role, permission);
}
