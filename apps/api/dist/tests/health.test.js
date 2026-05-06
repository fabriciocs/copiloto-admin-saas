import request from 'supertest';
import { createApp } from '../app.js';
describe('health route', () => {
    it('returns service status and request id', async () => {
        const app = createApp();
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body.ok).toBe(true);
        expect(response.body.service).toBe('copiloto-api');
        expect(response.body.requestId).toBeTruthy();
    });
});
