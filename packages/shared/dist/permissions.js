export const rolePermissions = {
    admin: [
        'company:manage',
        'users:manage',
        'clients:read',
        'clients:write',
        'opportunities:write',
        'proposals:write',
        'finance:read',
        'finance:write',
        'payments:register',
        'charges:create',
        'dashboard:read',
        'audit:read'
    ],
    finance: [
        'clients:read',
        'clients:write',
        'finance:read',
        'finance:write',
        'payments:register',
        'charges:create',
        'dashboard:read'
    ],
    commercial: [
        'clients:read',
        'clients:write',
        'opportunities:write',
        'proposals:write',
        'dashboard:read'
    ],
    viewer: ['clients:read', 'finance:read', 'dashboard:read', 'audit:read']
};
export function hasPermission(role, permission) {
    return rolePermissions[role]?.includes(permission) ?? false;
}
