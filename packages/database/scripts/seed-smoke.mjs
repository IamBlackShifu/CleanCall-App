import assert from 'node:assert/strict';
import { validateSeedTarget, seedDemo } from './seed-lib.mjs';
validateSeedTarget(process.env);
const { PrismaClient } = await import('@prisma/client');
const client = new PrismaClient();
try {
  await seedDemo(client);
  await seedDemo(client);
  assert.equal(await client.user.count({ where: { id: { in: ['seed-customer-01', 'seed-cleaner-01'] } } }), 2);
  const cleaner = await client.cleanerProfile.findUniqueOrThrow({ where: { id: 'seed-cleaner-profile-01' }, include: { serviceAreas: true } });
  assert.equal(cleaner.vettingStatus, 'PENDING');
  assert.deepEqual(cleaner.serviceAreas.map(area => area.outwardCode).sort(), ['E1', 'E2']);
  console.log('Database seed smoke test passed: two users, pending cleaner, two unique areas after repeat seeding.');
} finally { await client.$disconnect(); }
