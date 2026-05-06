import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/AppError.js';
import { logger } from '../logging/logger.js';

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof AppError) {
    logger.warn(
      { requestId: req.requestId, code: err.code, details: err.details },
      err.message
    );

    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        requestId: req.requestId
      }
    });
    return;
  }

  logger.error({ requestId: req.requestId, err }, 'Unhandled error');

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Erro inesperado. Tente novamente ou informe o suporte.',
      requestId: req.requestId
    }
  });
};
