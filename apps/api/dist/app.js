import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler } from './core/middlewares/errorHandler.js';
import { requestIdMiddleware } from './core/middlewares/requestId.js';
import { logger } from './core/logging/logger.js';
import { healthRouter } from './modules/health/health.routes.js';
export function createApp() {
    const app = express();
    const allowedOrigins = env.CORS_ORIGINS === '*'
        ? true
        : env.CORS_ORIGINS.split(',').map((origin) => origin.trim());
    app.use(helmet());
    app.use(cors({
        origin: allowedOrigins,
        credentials: true
    }));
    app.use(express.json({ limit: '1mb' }));
    app.use(requestIdMiddleware);
    app.use((req, res, next) => {
        res.on('finish', () => {
            logger.info({
                method: req.method,
                path: req.path,
                statusCode: res.statusCode,
                requestId: req.requestId
            }, 'request completed');
        });
        next();
    });
    app.get('/', (_req, res) => {
        res.json({
            ok: true,
            service: 'copiloto-api'
        });
    });
    app.use('/health', healthRouter);
    app.use(errorHandler);
    return app;
}
