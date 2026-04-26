/**
 * Prisma seed script.
 * Run with: npm run prisma:seed
 */
import 'dotenv/config';
import { prisma } from '../src/lib/prisma';
import { UserRole } from '../src/generated/prisma/enums';

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // Optional: Clear existing data (use with caution)
  // await prisma.user.deleteMany();

  // Upsert so re-running the seed is idempotent
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'System Admin',
      email: 'admin@example.com',
      role: UserRole.admin,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      name: 'Test User',
      email: 'user@example.com',
      role: UserRole.user,
    },
  });

  const moderator = await prisma.user.upsert({
    where: { email: 'mod@example.com' },
    update: {},
    create: {
      name: 'Content Moderator',
      email: 'mod@example.com',
      role: UserRole.moderator,
    },
  });

  console.log(`✅ Seeded users: ${admin.name}, ${user.name}, ${moderator.name}`);
}

main()
  .catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  })
  .finally(() => void prisma.$disconnect());
