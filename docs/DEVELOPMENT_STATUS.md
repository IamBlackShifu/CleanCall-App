# CleanCall - done and pending

Last updated: 2 January 2027. Source of truth: repository code, executed checks and owner-reviewed branch history.

## Where we are

**Engineering foundation is implemented. Customer, cleaner and admin interfaces are working synthetic previews. Real accounts, vetting, bookings and payments are not implemented.**

Remote develop is 6eb97f0 (owner configuration update after db5ceb5). The earlier role/design UI is still in draft PR #14. Reviewed feature integration through db5ceb5 (including PRs #11 and #12). Current work is on feat/cleaning-brand-launch in [draft PR #14](https://github.com/IamBlackShifu/CleanCall-App/pull/14), targeting develop. The owner requested the January journey/design revision while this draft was under review. It has not been merged, released to main or deployed by this agent.

## Latest slice: broad UI and navigation

Owner direction on 2 January: prioritise complete screen journeys and polish before wiring business logic. The existing UI draft now includes customer/cleaner tab workspaces, reversible detail navigation, offline discovery/profiles/saved cleaners, request planning/review, booking/payment/change/completion/receipt information, recovery, conversations/help/account, cleaner requests/availability/earnings/profile readiness, and admin booking/review/support/activity/settings previews.

**Read [PRODUCT_SCREENS.md](PRODUCT_SCREENS.md) for every screen, working interaction, architectural direction, validation, screenshots and pending integration.** Sample state remains local. No real authentication, booking, payment, message or verification is implemented. The API discovery preview remains reachable separately.

Current checks: lint, workspace typechecks, admin build and Expo web export passed; all 45 unit tests passed (including 23 mobile tests). Browser walkthroughs passed for role flows and admin simulations. Forty captures use product-web-* names; repeatable browser scripts are included. No phone was connected: native hardware, iOS, large fonts and assistive technology are pending.

## What has been done

| Area | Implemented now | Limit |
| --- | --- | --- |
| Foundation | Mobile, admin, API, shared contracts/design/database workspaces; lint, typechecks, unit tests and CI | No production deployment |
| Customer journey | Role entry/account/recovery, tab navigation, offline discovery/profiles/saved list, request/review/detail, shared help/account screens; legacy API search retained | Session-only UI; no booking or real account |
| Cleaner journey | Today, requests/detail, voluntary response simulation, availability, earnings, profile edit/readiness and account/help | Session-only samples; no cross-role synchronisation or work allocation |
| Journey separation | Role retained between signup/login; no role toggle inside accounts/workspaces; Back returns to that journey | UI separation only, not server authorization |
| Identity/design | #00C2C2 teal, #29A3E3 sky, #0E3B66 navy and white; Nunito Bold 700; vector adaptation of supplied pin/drop/sparkle mark | Owner visual review pending |
| Onboarding polish | Compact single header, consistent light role/entry screens, shared controls/tokens, AA text colours and identical safe-area footer | Owner review and broader accessibility/device QA pending |
| Native assets | Regenerated app/adaptive/monochrome icons and white splash; Android system-bar safe areas | iOS/other device masks not verified |
| Admin dashboard | Directory plus booking inspection, review rehearsal, payment states, support cases, local simulation history and settings | No real evidence, transactions, server permissions or durable audit |
| API | Validated synthetic discovery, local-only safe defaults; dev watcher tsconfig corrected | Not connected to real profile storage/auth |
| Database | Prisma schema, migration and guarded repeatable fictional seed with CI | Schema is not integrated into profile editing/discovery |
| Documentation | Design guide, role journeys, threat model, privacy checklist, native build notes and screenshot evidence | Legal/privacy/payment reviews remain open |

Latest UI revision: [onboarding polish, executed checks and screenshots](ONBOARDING_POLISH.md). Navigation and existing routes remain intact.

## Earlier verification checkpoints (historical)

- Onboarding polish: mobile typecheck, repository lint and all 19 mobile tests passed; native rebuild passed in 2m 39s, installed and both role journeys passed on the phone. Updated onboarding-* screenshots supersede the earlier mobile layout evidence.
- **41 unit tests passed**, including four journey-isolation tests. Lint and all workspace typechecks passed.
- GitHub quality and PostgreSQL database checks passed on January feature commit add77f4.
- API and admin production builds passed. Corrected API development startup and /health passed on an isolated local port.
- Browser QA passed at 1440x1100 and 390x844: Nunito headings, exact teal accent, profiles, navigation/disclosure and no narrow-page overflow. Four screenshots saved.
- Icon/splash sizes and alpha checks passed. Navy-on-teal normal-text contrast measured 5.17:1.
- January Android release variant built in 6m 21s (316 tasks), installed and cold-launched on the connected phone. The white splash and updated chooser were visually inspected.
- Physical phone navigation passed: cleaner signup -> cleaner workspace; cleaner login/signup retains cleaner role; customer login -> customer workspace; customer-only guest path; hardware Back returns through the correct entry to the chooser.
- Final UI polish found during device testing: cleaner-specific empty-field examples and visible postcode placeholder text are implemented. The final APK refresh also built successfully in 2m 48s (17 tasks executed, 299 up-to-date), installed and cold-launched. Refreshed screenshots confirm both corrections. Only the Nunito 700 face is bundled, avoiding unused font weights.

The previous journey/design checkpoint has twelve screenshots saved and inspected (eight native mobile states, four browser states). Current evidence: [ROLE_JOURNEYS.md](ROLE_JOURNEYS.md) and journey-* files in [screenshots](screenshots). Earlier brand-* images and December native build timing are historical, retained separately in [BRAND_LAUNCH.md](BRAND_LAUNCH.md).

## What is still pending - delivery order

1. **Finish review/QA:** review the new screen inventory and UI-first architecture; validate native tab/Back navigation, deep-link/browser history decisions, and keyboard/focus behavior. owner review of PR #14, native API networking, TalkBack, larger fonts, iOS and more launcher masks. The native release preview currently shows a network error against the loopback HTTP demo API; dashboard discovery returns all three synthetic profiles. Do not present native discovery networking as verified.
2. **Real identity and permissions:** select/document the auth adapter; secure login/recovery, customer/cleaner/admin roles, server ownership checks and authorization tests. Demo login currently grants no real authority.
3. **Persisted profiles and mock review:** wire the database to protected profile editing, audit admin review decisions, implement explicit pending/needs-info/approved/rejected states and prevent unapproved real profiles appearing in discovery.
4. **Availability and bookings:** cleaner-controlled availability, customer-selected cleaner, voluntary accept/decline, slot concurrency and UK timezone handling, access-controlled messages.
5. **Approved test payments:** specialist-reviewed funds flow, connected accounts, integer-pence booking snapshots/ledger, signed idempotent webhooks, refunds, reconciliation and payout records. No live payments without approval.
6. **Operations:** booking inspection, disputes/support, two-way reviews and audit trails without ratings-driven bans or acceptance quotas.
7. **Pilot readiness:** dependency remediation, privacy/retention/DPIA, legal/worker-status/substitution/insurance decisions, security review, backup/restore rehearsal and separate deployment approval.

## Blockers and decisions

| Item | Current position |
| --- | --- |
| Integration | Owner reviews every feature before merge into develop; main releases are separate |
| Cloud development | 06:00 Africa/Harare, one-hour instruction budget; last checked 1 January: paused and requires user action. Do not assume tomorrow will run |
| Repository enforcement | Branch protection and independent reviewer identity outstanding from the last check |
| Mobile preview tooling | Phone Expo Go has updated to SDK 58 while this project uses SDK 55. Local native APK used for January UI checks |
| Dependencies | Last explicit production audit, 31 December: 20 findings (8 high, 12 moderate). Not remediated in this UI slice; no force upgrades |
| Provider/legal decisions | Auth provider, production hosting and approved legal/payment flows still need decisions/access |

The scheduler prompt was refreshed on 1 January to point to this handoff and the role/design revision; its paused state and budget were preserved. The scheduler reads this document before choosing work. Current next integration slice after UI review: **identity/server permissions**, followed by persisted profiles and an isolated mock review queue. No actual vetting status, insurance or legal clearance is implied by completed UI.
