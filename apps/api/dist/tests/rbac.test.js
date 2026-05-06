import { hasPermission } from '../core/security/rbac.js';
describe('rbac', () => {
    it('allows finance to create charges', () => {
        expect(hasPermission('finance', 'charges:create')).toBe(true);
    });
    it('blocks commercial from writing finance', () => {
        expect(hasPermission('commercial', 'finance:write')).toBe(false);
    });
});
