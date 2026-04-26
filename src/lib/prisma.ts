import { PrismaClient } from '../generated/prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { appConfig } from '../config/app.config';
import { env } from '../config/env';
import { logger } from './logger';

// Global singleton to prevent multiple client instances in dev (hot-reload)
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const createPrismaClient = (): PrismaClient => {
  const connectionString = env.DATABASE_URL;
  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log: appConfig.isDevelopment
      ? [
          { emit: 'event', level: 'query' },
          { emit: 'event', level: 'error' },
          { emit: 'event', level: 'warn' },
        ]
      : [{ emit: 'event', level: 'error' }],
  });
};

export const prisma: PrismaClient = globalThis.__prisma ?? createPrismaClient();

if (appConfig.isDevelopment) {
  globalThis.__prisma = prisma;

  // Log queries in development
  (prisma.$on as Function)('query', (e: { query: string; duration: number }) => {
    logger.debug(`Prisma Query: ${e.query} [${e.duration}ms]`);
  });
}

(prisma.$on as Function)('error', (e: { message: string }) => {
  logger.error(`Prisma Error: ${e.message}`);
});
