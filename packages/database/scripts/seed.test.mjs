import assert from 'node:assert/strict';
import test from 'node:test';
import { validateSeedTarget, seedDemo, demoUsers } from './seed-lib.mjs';
const env = { CLEANCALL_SEED_DEMO: 'true', DATABASE_URL: 'postgresql://demo:demo@localhost:5432/cleancall?schema=cleancall_demo' };
test('seed target requires opt-in, local database and dedicated schema', () => {
  assert.doesNotThrow(() => validateSeedTarget(env));
  for (const change of [{ CLEANCALL_SEED_DEMO: '' }, { NODE_ENV: 'production' }, { DATABASE_URL: 'bad' },
    ...['postgresql://remote/cleancall?schema=cleancall_demo', 'postgresql://localhost/cleancall?schema=public',
      'postgresql://localhost/other?schema=cleancall_demo', 'postgresql://localhost/cleancall?schema=cleancall_demo&host=remote',
      'postgresql://localhost/cleancall?schema=cleancall_demo&schema=public'].map(DATABASE_URL => ({ DATABASE_URL }))]) {
    assert.throws(() => validateSeedTarget({ ...env, ...change }));
  }
});
test('fixtures are synthetic, pending and never create an admin', () => {
  assert.ok(demoUsers.every(user => user.email.endsWith('@cleancall.invalid') && user.role !== 'ADMIN'));
  assert.equal(demoUsers[1].cleanerProfile.create.vettingStatus, 'PENDING');
});
test('seed transaction uses create-only updates so reruns preserve edits', async () => {
  const records = new Map(); let transactions = 0;
  const client = { $transaction: async run => { transactions++; await run({ user: { upsert: async ({ where, create, update }) => {
    assert.deepEqual(update, {});
    if (!records.has(where.id)) records.set(where.id, structuredClone(create));
  } } }); } };
  await seedDemo(client);
  records.get('seed-cleaner-01').cleanerProfile.create.hourlyRatePence = 3000;
  await seedDemo(client);
  assert.equal(records.size, 2); assert.equal(transactions, 2);
  assert.equal(records.get('seed-cleaner-01').cleanerProfile.create.hourlyRatePence, 3000);
});
