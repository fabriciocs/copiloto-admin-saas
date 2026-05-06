import crypto from 'node:crypto';
export function requestIdMiddleware(req, res, next) {
    req.requestId = String(req.header('x-request-id') || crypto.randomUUID());
    res.setHeader('x-request-id', req.requestId);
    next();
}
