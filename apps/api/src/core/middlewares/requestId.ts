import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

declare global {
  namespace Express {
    interface Request {
      requestId: string;
    }
  }
}

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction) {
  req.requestId = String(req.header('x-request-id') || crypto.randomUUID());
  res.setHeader('x-request-id', req.requestId);
  next();
}
