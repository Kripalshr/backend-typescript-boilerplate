import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { appConfig } from '../../config/app.config';

export const healthCheck = (_req: Request, res: Response): void => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'Server is running',
    data: {
      status: 'healthy',
      environment: appConfig.env,
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      memoryUsage: process.memoryUsage(),
    },
  });
};
