import app from './app';
import { appConfig } from './config/app.config';
import { logger } from './lib/logger';
import { prisma } from './lib/prisma';

const server = app.listen(appConfig.port, () => {
  logger.info(`🚀 Server started`);
  logger.info(`   Environment : ${appConfig.env}`);
  logger.info(`   Port        : ${appConfig.port}`);
  logger.info(`   API Prefix  : ${appConfig.apiPrefix}`);
  logger.info(`   Health      : http://localhost:${appConfig.port}${appConfig.apiPrefix}/health`);
});

// ── Graceful shutdown ─────────────────────────────────────────────────────────
const shutdown = (signal: string): void => {
  logger.warn(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    logger.info('HTTP server closed.');
    await prisma.$disconnect();
    logger.info('Prisma client disconnected.');
    process.exit(0);
  });

  // Force kill if server doesn't close in 10s
  setTimeout(() => {
    logger.error('Forced shutdown after timeout.');
    void prisma.$disconnect();
    process.exit(1);
  }, 10_000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('unhandledRejection', (reason: unknown) => {
  logger.error('Unhandled Rejection:', reason);
  // Let the process crash — systemd / pm2 will restart it
  process.exit(1);
});
