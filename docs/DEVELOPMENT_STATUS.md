# CleanCall development status - 1 January 2027

## Where we are

Engineering foundation and M2 interface previews are implemented with synthetic data. This is not an authenticated or bookable marketplace. The API still serves fictional discovery fixtures; the PostgreSQL schema/seed is not connected to live profile editing.

Reviewed develop is db5ceb5, including the previous foundation backlog, cleaner onboarding PR #11 and welcome/account preview PR #12. PR #14 (feat/cleaning-brand-launch) incorporates that base and adds the shared cleaning identity and native launch assets. The owner revised this ongoing slice on 1 January: separate customer/cleaner journeys, bright teal/sky/navy/white, Nunito Bold 700 and a pin/drop/sparkle reference. Implementation now includes those changes; it remains for owner review. No merge, main release or deployment by this agent.

## Current slice - 1 January

Separate chooser, role-specific welcome/account routes and distinct customer discovery / cleaner onboarding components are implemented. Cleaner screens do not mount discovery or fetch its profiles. Guest access belongs only to the customer journey. This is UI isolation, not server authorization. Details and current screenshots: ROLE_JOURNEYS.md.

The requested palette and locally bundled Nunito 700 are applied across mobile/admin, and a vector adaptation of the supplied mark regenerates the icon/splash assets. Latest lint, typechecks, 41 unit tests, API/admin builds, four browser states and asset metadata checks pass. The native APK rebuild and device screenshots are in progress. The API dev command also now selects its decorator-enabled TypeScript config; startup and health were verified.

The sections below retain prior verification history; brand-* screenshots and 31 December native timing describe the previous artwork. New journey-* evidence identifies this revision.

## Done

| Area | Implemented behaviour |
| --- | --- |
| Foundation | Mobile/admin/API workspaces, shared contracts, lint/typechecks/tests/build CI and safe local runtime defaults |
| Discovery | Postcode-filtered synthetic cleaners, strict query and response validation, cancellation/timeout/retry |
| Admin | Navy/teal dashboard skeleton, directory/filtering and expandable sample profiles |
| Database | Prisma schema, initial migration, guarded synthetic seed and repeat-seed PostgreSQL CI |
| Mobile journey | Welcome, fictional login/signup, guest access, role previews and session-only onboarding with cleaner-set rates/areas |
| Visual slice, PR #14 | Shared cleaning icons across all current screens, C/sparkle mark, app/adaptive icons, native splash configuration, development composition preview and corrected Back routing |
| Review evidence | Thirteen current browser/Android screenshots in docs/screenshots; screenshot capture is now part of AGENTS.md |
| Safety records | Preliminary threat model, privacy/DPIA checklist, explicit synthetic-only and verification/payment gates |

## Verification actually completed

- Integrated lint, workspace typechecks and all 37 unit tests passed.
- GitHub quality and PostgreSQL database checks passed on PR #14's safe-area code head 86a4ade.
- Contracts/API/admin production builds passed; production Android JavaScript/Hermes export passed.
- Expo native configuration introspection and isolated Android prebuild passed.
- All four image assets passed dimension/alpha checks; the main app icon is opaque.
- Physical Android Expo Go: welcome -> cleaner sample signup -> onboarding; login and guest -> customer discovery; launch preview Back -> workspace Back -> welcome passed.
- Browser: navigation, profile expansion, verification placeholder, icons with labels and no page overflow at 1440x1100 and 390x844 passed.

## Native Android verification completed

The local arm64 release variant built successfully in 26m 2s (277 tasks) from a clean short-path checkout on drive D using JDK 17. It installed on the connected phone and cold-launched successfully. The final corrected build also passed in 9m 34s (316 tasks: 222 executed, 94 up-to-date), installed, and cold-launched in 1.636 seconds on a repeat run. The actual navy/aqua splash and following welcome screen were visually inspected and saved separately from the composition preview. The APK uses local development signing and is not a store release.

Earlier failures were resolved without framework patches: JDK 17 avoids the Gradle/Foojay toolchain error, and short checkout/cache paths avoid Windows/Ninja's 260-character path limit. Changing the cache path also required resetting stale generated Ninja dependency files. The phone's screen recorder failed with encoder error -38; sequential ADB screenshots captured the real launch instead. An initial welcome-text assertion failed after the UI had moved on before the dump. After the final build, welcome heading/account-action assertions and login -> hardware Back -> welcome checks passed.

Initial native screenshots exposed system-bar overlap on the welcome screen. The SDK-compatible safe-area provider/view correction in 86a4ade is built and visually verified on the connected phone: welcome and login content clear the top and bottom system bars. Lint, typechecks and all 37 tests pass. iOS launch, multiple launcher masks, TalkBack, large-font checks and native release API networking remain pending. See BRAND_LAUNCH.md and ANDROID_SMOKE.md for evidence and build steps.

## Still to do, in delivery order

1. Owner review of PR #14; address findings before integration. Complete remaining accessibility/device checks.
2. Identity and server permissions: choose/document the auth adapter, secure login/recovery, customer/cleaner/admin roles and ownership tests. Current login/signup screens confer no authority.
3. Persisted profiles and mock vetting: connect the database, protect edits, add an audited admin review queue, and exclude unapproved cleaners from real discovery. Preserve cleaner-controlled rates, areas and availability.
4. Bookings: customer-selected cleaner, voluntary accept/decline, concurrency-safe slots, UK timezone rules and access-controlled messaging.
5. Approved test payments: funds-flow decision, connected-account onboarding, integer-pence price snapshots/ledger, signed idempotent webhooks, refunds and reconciliation.
6. Operations: booking/dispute tooling, two-way reviews and support processes without automatic acceptance/rating sanctions.
7. Pilot gates: dependency remediation, privacy/retention/DPIA review, legal/worker-status/insurance decisions, accessibility/device QA, security review and backup/restore rehearsal. Deployment needs separate approval.

## Automation and remaining decisions

The configured cloud cadence is 06:00 Africa/Harare with a one-hour instruction budget. It was last observed paused and requiring user action on 31 December; a completed run marker exposed no readable result. Do not assume an upcoming run is active. The task prompt was updated on 31 December to point to merged PRs #11/#12 and current draft #14, read this handoff and inspect actual PR state; its paused state and one-hour budget were preserved. Normal future runs must create draft PRs, not merge.

Branch protections and an independent reviewer identity remain outstanding from the last check. The 31 December npm audit --omit=dev reports 20 advisories (8 high, 12 moderate, zero critical). These include transitive Expo, Prisma and SVG dependencies; this is a dependency audit, not proof that every advisory is reachable in the app. Compatible remediation and validation remain outstanding; no force upgrades were applied. Real personal data, evidence-backed vetting, bookings and payments remain disabled. Legal/privacy/payment decisions are not approved by UI completion.
