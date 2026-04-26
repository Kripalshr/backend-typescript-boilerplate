// prisma.config.ts — Prisma v7 configuration
// Connection URL is read from the environment here, NOT in schema.prisma
import 'dotenv/config';
import { defineConfig } from 'prisma/config';

if (!process.env['DATABASE_URL']) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env['DATABASE_URL'],
  },
});
