import type { Request, Response, NextFunction } from 'express';
import { ZodError, type ZodIssue } from 'zod';
import { StatusCodes } from 'http-status-codes';
import { AppError, ValidationError } from '../errors/AppError';
import { logger } from '../lib/logger';
import { appConfig } from '../config/app.config';
import type { ApiResponse } from '../types/api.types';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): Response => {
  logger.error({
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  });

  // Zod validation errors
  if (err instanceof ZodError) {
    const issues: ZodIssue[] = err.issues;
    const response: ApiResponse = {
      success: false,
      message: 'Validation failed',
      errors: issues.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
        code: e.code,
      })),
      timestamp: new Date().toISOString(),
    };
    return res.status(StatusCodes.UNPROCESSABLE_ENTITY).json(response);
  }

  // Operational errors
  if (err instanceof ValidationError) {
    const response: ApiResponse = {
      success: false,
      message: err.message,
      errors: Object.entries(err.fields).flatMap(([field, messages]) =>
        messages.map((message) => ({ field, message })),
      ),
      timestamp: new Date().toISOString(),
    };
    return res.status(err.statusCode).json(response);
  }

  if (err instanceof AppError) {
    const response: ApiResponse = {
      success: false,
      message: err.message,
      timestamp: new Date().toISOString(),
    };
    return res.status(err.statusCode).json(response);
  }

  // Unknown / programmer errors
  const response: ApiResponse = {
    success: false,
    message: appConfig.isProduction ? 'Internal server error' : err.message,
    ...(appConfig.isDevelopment && { errors: [{ message: err.stack ?? err.message }] }),
    timestamp: new Date().toISOString(),
  };
  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(response);
};

export const notFoundHandler = (req: Request, res: Response): Response => {
  const response: ApiResponse = {
    success: false,
    message: `Route ${req.method} ${req.url} not found`,
    timestamp: new Date().toISOString(),
  };
  return res.status(StatusCodes.NOT_FOUND).json(response);
};
