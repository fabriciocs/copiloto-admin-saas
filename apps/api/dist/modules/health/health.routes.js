import { Router } from 'express';
export const healthRouter = Router();
healthRouter.get('/', (req, res) => {
    res.json({
        ok: true,
        service: 'copiloto-api',
        requestId: req.requestId
    });
});
