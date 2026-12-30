# Development status - 30 December 2026

## Integration checkpoint

The owner explicitly authorized integration of all existing features into develop on 30 December. The integration branch combines PRs #5-#9 plus the Expo SDK 55 dependency alignment, preserving their commit ancestry. This is a one-off authorization; future features still require owner review. Main and deployment remain separate gates. Check the integration PR for the final remote merge result.

## Implemented (synthetic demo only)

- Mobile discovery, postcode filtering and independent-cleaner introduction.
- Navy/teal corporate and domestic cleaning visual direction, dashboard skeleton, outline icons and expandable sample profile details.
- API health/search endpoints, strict query validation, safe internal errors and HTTP integration checks.
- Runtime response validation in both clients; mobile cancellation, stale-response protection, timeout and retry.
- Prisma profile schema, initial migration, guarded local synthetic seed and repeat-seed PostgreSQL CI test. API discovery still uses fixtures, not database records.
- Expo SDK 55 compatibility alignment (React Native 0.83.10); baseline Android USB smoke demonstrated discovery on 29 December. Post-update phone QA remains pending.
- CI lint, typechecks, tests, API/dashboard build and database job.

## Validation executed on combined code

26 unit tests passed (API 7, mobile 4, contracts 12, database 3). Lint, all workspace typechecks, HTTP integration test, contracts/API/admin production builds, Prisma validation/generation, local migration deploy and PostgreSQL repeat-seed integration test passed. No pending local migrations. Browser visual QA and the updated Android build have not been verified at this checkpoint.

## Pending, in priority order

1. M2: identity/provider decision, secure authentication and recovery, server-enforced roles, customer profile and cleaner onboarding with cleaner-controlled rates/areas. Mock onboarding may be rehearsed without collecting personal data.
2. M2: database-backed profiles, availability, mock vetting queue, evidence-aware status transitions and audited admin access. Unapproved real cleaners must never enter discovery.
3. M3: customer-selected booking requests, voluntary accept/decline, concurrency-safe availability, UK timezone handling and controlled messaging.
4. M4: approved test payment flow, connected accounts, immutable price/commission ledger, signed idempotent webhooks, refunds and reconciliation.
5. M5: operational booking/dispute tooling and two-way reviews without automatic sanctions.
6. M6: privacy/retention/DPIA and threat-model review, dependency remediation, accessibility/device QA, backup recovery and pilot approval.

Legal/worker-status, consumer protection, insurance and payment funds-flow decisions remain unapproved. No real vetting, bookings or payments are active. Last dependency audit reported 10 advisories (7 high, 3 moderate); this is historical, not a fresh audit of the integrated lockfile.

## Cloud handoff

Daily development is configured for 06:00 Africa/Harare with a one-hour instruction budget. The one-off cloud readiness check passed repository clone, dependency installation and baseline tests; this does not prove unattended authenticated Git push. Normal runs create draft feature PRs into develop and must not merge. Remote branch protections were last observed unconfigured; independent review identity is also outstanding. Read this file and actual open PRs at each run; do not repeat completed foundation work.

Live schedule check on 30 December: the 06:00 Africa/Harare task is paused. Its latest run is recorded completed but exposes no readable result and requires user action. Do not assume tomorrow will run until the task is resumed and its action requirement resolved. The agent did not change its enabled state.

## New slice after integration

PR #10 merged the existing backlog into develop at f99a11b. GitHub confirms PRs #5-#9 merged; combined quality and database jobs passed. Main was unchanged.

The next feature branch, feat/cleaner-onboarding-preview, adds an interactive session-only cleaner onboarding rehearsal (rate, areas, review and pending simulation). It is separate new work for owner review, not completed authentication or live onboarding. Physical Android smoke passed for review/pending, tab reset and zero-rate validation. See ONBOARDING_PREVIEW.md, THREAT_MODEL.md and PRIVACY_CHECKLIST.md. The 06:00 cloud task remains paused and requires user action.

## Cleaning identity and launch feature

The owner has now merged onboarding PR #11 and welcome/account preview PR #12 into develop (db5ceb5). Feature PR #14 integrates that reviewed base and applies the same cleaning icons to welcome, login/signup, onboarding, discovery and admin. Native launch uses the modern Expo splash plugin and matching adaptive icons. Test screenshots are saved in docs/screenshots. See BRAND_LAUNCH.md for actual checks and remaining native/platform QA. PR #14 remains for owner review; this agent did not merge it or release to main.
