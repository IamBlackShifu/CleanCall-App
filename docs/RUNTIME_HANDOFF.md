# Runtime configuration slice — 2026-12-28

Independent branch fix/demo-runtime-config from develop; does not depend on unreviewed PR #2. Adds validated API startup configuration, loopback binding by default, explicit LAN opt-in and production-mode rejection for the unauthenticated demo.

Validation executed: npm test (12 passed), npm run lint (passed), npm run build -w @cleancall/api (passed), git diff --check (passed). No database migration or UI changes.

Cloud readiness check completed: ephemeral Linux environment cloned PR #2 head 6fb6dfdd3678d313baf5d15795363bdc17ba80c1, ran npm ci --ignore-scripts and npm test (8 passed). Git required the supplied CODEX_PROXY_CERT CA via http.sslCAInfo; never disable SSL verification. Shell push credentials remain untested. GitHub-app branch and PR writes have succeeded in the interactive session. Branch protections remain an owner setup task.

Next scheduled run: inspect both PR #2 and this independent runtime PR, address feedback first and avoid duplicating either. Dependency advisory triage remains the next independent foundation task. Do not start M2 or treat these changes as approved until foundation gates are satisfied.
