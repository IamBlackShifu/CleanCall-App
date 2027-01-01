/** Restrict seeding to the explicit local demo schema; never echo credentials. */
export function validateSeedTarget(env) {
  if (env.NODE_ENV === 'production' || env.CLEANCALL_SEED_DEMO !== 'true') throw new Error('Set CLEANCALL_SEED_DEMO=true in a non-production environment.');
  let url;
  try { url = new URL(env.DATABASE_URL); } catch { throw new Error('A local demo DATABASE_URL is required.'); }
  if (!['postgres:', 'postgresql:'].includes(url.protocol) ||
      !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.pathname !== '/cleancall' ||
      url.searchParams.get('schema') !== 'cleancall_demo' ||
      [...url.searchParams.keys()].some(key => key !== 'schema') || url.searchParams.getAll('schema').length !== 1 || url.hash) {
    throw new Error('Seed requires local database cleancall and schema cleancall_demo with no other URL parameters.');
  }
}

export const demoUsers = [
  { id: 'seed-customer-01', email: 'customer-01@cleancall.invalid', role: 'CUSTOMER', customerProfile: { create: { id: 'seed-customer-profile-01', firstName: 'Demo customer' } } },
  { id: 'seed-cleaner-01', email: 'cleaner-01@cleancall.invalid', role: 'CLEANER', cleanerProfile: { create: {
    id: 'seed-cleaner-profile-01', displayName: 'Demo cleaner', hourlyRatePence: 2200, vettingStatus: 'PENDING',
    serviceAreas: { create: [{ id: 'seed-area-01', outwardCode: 'E1' }, { id: 'seed-area-02', outwardCode: 'E2' }] }
  } } }
];

/** Atomic, create-only fixtures: reruns never reset edited rates or vetting. */
export async function seedDemo(client) {
  await client.$transaction(async tx => {
    for (const user of demoUsers) {
      await tx.user.upsert({ where: { id: user.id }, create: user, update: {} });
    }
  });
}
