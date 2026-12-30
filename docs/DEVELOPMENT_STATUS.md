# CleanCall development status - 30 December 2026

## Where we are

Engineering foundation and M2 interface previews are implemented with synthetic data. This is not an authenticated or bookable marketplace. The API still serves fictional discovery fixtures; the PostgreSQL schema/seed is not connected to live profile editing.

Reviewed develop is db5ceb5, including the previous foundation backlog, cleaner onboarding PR #11 and welcome/account preview PR #12. PR #14 (feat/cleaning-brand-launch) incorporates that base and adds the shared cleaning identity and native launch assets. It remains for owner review; this agent has not merged it, released to main or deployed.

## Done

| Area | Implemented behaviour |
| --- | --- |
| Foundation | Mobile/admin/API workspaces, shared contracts, lint/typechecks/tests/build CI and safe local runtime defaults |
| Discovery | Postcode-filtered synthetic cleaners, strict query and response validation, cancellation/timeout/retry |
| Admin | Navy/teal dashboard skeleton, directory/filtering and expandable sample profiles |
| Database | Prisma schema, initial migration, guarded synthetic seed and repeat-seed PostgreSQL CI |
| Mobile journey | Welcome, fictional login/signup, guest access, role previews and session-only onboarding with cleaner-set rates/areas |
| Visual slice, PR #14 | Shared cleaning icons across all current screens, C/sparkle mark, app/adaptive icons, native splash configuration, development composition preview and corrected Back routing |
| Review evidence | Ten current browser/Android screenshots in docs/screenshots; screenshot capture is now part of AGENTS.md |
| Safety records | Preliminary threat model, privacy/DPIA checklist, explicit synthetic-only and verification/payment gates |

## Verification actually completed

- Integrated lint, workspace typechecks and all 37 unit tests passed.
- GitHub quality and PostgreSQL database checks passed on PR #14's code/asset head 14e0837.
- Contracts/API/admin production builds passed; production Android JavaScript/Hermes export passed.
- Expo native configuration introspection and isolated Android prebuild passed.
- All four image assets passed dimension/alpha checks; the main app icon is opaque.
- Physical Android Expo Go: welcome -> cleaner sample signup -> onboarding; login and guest -> customer discovery; launch preview Back -> workspace Back -> welcome passed.
- Browser: navigation, profile expansion, verification placeholder, icons with labels and no page overflow at 1440x1100 and 390x844 passed.

## Current verification blocker

No native release APK or release-launch screenshot has been produced yet. The first native attempt hit React Native/Foojay's Gradle 9 IBM_SEMERU toolchain error. Selecting an existing JDK 17 resolved that stage. The next attempt reached native C++ compilation but failed on Windows/Ninja paths longer than 260 characters in the nested worktree. A clean, short-path checkout on drive D is being used for the next attempt. No framework dependencies were patched to hide either failure. The splash screenshot is a labelled composition preview, not native launch evidence.

See BRAND_LAUNCH.md for screenshots and build details. iOS launch, multiple launcher masks, TalkBack and large-font checks remain pending.

## Still to do, in delivery order

1. Finish native Android launch verification and owner review of PR #14; handle any review findings before integration.
2. Identity and server permissions: choose/document the auth adapter, secure login/recovery, customer/cleaner/admin roles and ownership tests. Current login/signup screens confer no authority.
3. Persisted profiles and mock vetting: connect the database, protect edits, add an audited admin review queue, and exclude unapproved cleaners from real discovery. Preserve cleaner-controlled rates, areas and availability.
4. Bookings: customer-selected cleaner, voluntary accept/decline, concurrency-safe slots, UK timezone rules and access-controlled messaging.
5. Approved test payments: funds-flow decision, connected-account onboarding, integer-pence price snapshots/ledger, signed idempotent webhooks, refunds and reconciliation.
6. Operations: booking/dispute tooling, two-way reviews and support processes without automatic acceptance/rating sanctions.
7. Pilot gates: dependency remediation, privacy/retention/DPIA review, legal/worker-status/insurance decisions, accessibility/device QA, security review and backup/restore rehearsal. Deployment needs separate approval.

## Automation and remaining decisions

The configured cloud cadence is 06:00 Africa/Harare with a one-hour instruction budget. It was last observed paused and requiring user action on 30 December; a completed run marker exposed no readable result. Do not assume an upcoming run is active. The task prompt was updated to read this handoff and actual PR state. Normal future runs must create draft PRs, not merge.

Branch protections and an independent reviewer identity remain outstanding from the last check. The historical dependency audit reported 10 advisories (7 high, 3 moderate); it has not been rerun against this slice. Real personal data, evidence-backed vetting, bookings and payments remain disabled. Legal/privacy/payment decisions are not approved by UI completion.
