# Local synthetic database seed

The seed is for the local cleancall database and dedicated cleancall_demo schema only. It creates two fictional users (customer and cleaner), a PENDING cleaner profile and two service areas. Emails use .invalid; there are no passwords, admin accounts, verification evidence or real locations. The API still uses its static demo directory, not this database.

## Windows setup

For D-drive storage, first use Docker Desktop Settings > Resources > Advanced > Disk image location to relocate its disk to D:\DockerData, then Apply/Restart. Starting Docker from a D-drive working directory does not relocate images or volumes. No application Docker data should be committed to Git.

After Docker storage is configured and the engine is running:

```powershell
docker compose up -d postgres
$env:DATABASE_URL='postgresql://cleancall:cleancall_dev_only@localhost:5432/cleancall?schema=cleancall_demo'
$env:CLEANCALL_SEED_DEMO='true'
npm run db:generate
npm run migrate:deploy -w @cleancall/database
npm run db:seed:demo
npm run db:seed:demo
```

Guard checks reject production mode, nonlocal hosts, other databases/schemas and extra URL parameters. These checks prevent common mistakes; they are not an authorization boundary or proof of database ownership. Use only a disposable local development database. Reruns use empty updates, preserving existing fixture edits. Conflicting records cause failure rather than overwriting unrelated data. All fixture creation occurs in one transaction.

`npm run test -w @cleancall/database` runs guard/fixture/create-only unit tests. `npm run test:integration -w @cleancall/database` is intended for a fresh migrated demo schema; it seeds twice and verifies row counts, pending status and unique areas. CI has a disposable Postgres service for that integration check. Do not run the smoke assertion against edited fixtures.

## Execution evidence

2026-12-29: npm test passed (16 tests including 3 database tests); initial lint passed. Local Docker daemon was unavailable when checked. Docker Desktop was subsequently started, but pulling PostgreSQL and local integration testing are blocked pending owner relocation of its existing C-drive disk to D:. No database migration or seed was run locally. CI integration is configured, not yet verified. Final schema/client checks are recorded in the PR.

Final local checks: npm run lint, npm run db:validate, npm run db:generate and git diff --check passed. PostgreSQL integration remains pending.

Update: owner authorised existing Docker storage. PostgreSQL ran in disposable container cleancall-seed-smoke-55432 on loopback port 55432 because another project owns 5432. migrate:deploy and test:integration both passed against the dedicated cleancall_demo schema (two users, pending cleaner, two unique areas after two seed runs). No other project's database was touched.
