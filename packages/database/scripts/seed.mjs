import { validateSeedTarget, seedDemo } from './seed-lib.mjs';
validateSeedTarget(process.env);
const { PrismaClient } = await import('@prisma/client');
const client = new PrismaClient();
try {
  await seedDemo(client);
  console.log('Synthetic demo fixtures ensured; no verification or login credentials created.');
} catch {
  console.error('Demo seed failed. Check the local database and migrations; details are omitted to protect connection information.');
  process.exitCode = 1;
} finally { await client.$disconnect(); }
