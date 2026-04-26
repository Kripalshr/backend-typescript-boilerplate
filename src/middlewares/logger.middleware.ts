import type { Request, Response, NextFunction } from 'express';
import { logger } from '../lib/logger';
import morgan from 'morgan';

// Morgan HTTP request logging stream
const stream = {
  write: (message: string): void => {
    logger.http(message.trim());
  },
};

export const httpLogger = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  { stream },
);

// Request context logger (attach request ID, etc.)
export const requestLogger = (req: Request, _res: Response, next: NextFunction): void => {
  logger.debug(`→ ${req.method} ${req.path}`, {
    query: req.query,
    ip: req.ip,
  });
  next();
};
