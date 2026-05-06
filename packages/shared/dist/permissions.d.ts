export type Role = 'admin' | 'finance' | 'commercial' | 'viewer';
export type Permission = 'company:manage' | 'users:manage' | 'clients:read' | 'clients:write' | 'opportunities:write' | 'proposals:write' | 'finance:read' | 'finance:write' | 'payments:register' | 'charges:create' | 'dashboard:read' | 'audit:read';
export declare const rolePermissions: Record<Role, Permission[]>;
export declare function hasPermission(role: Role, permission: Permission): boolean;
