# Customer and cleaner journeys

Owner direction, 1 January 2027: separate the cleaner from the person seeking cleaning, with the supplied teal/sky/navy/white identity and Nunito 700 headings. This revises the ongoing design slice in draft PR #14; no integration is implied.

## Behaviour

- Start at a two-choice welcome: Find a cleaner or Work as a cleaner.
- Each choice opens its own welcome, signup/login and workspace. Account type cannot be toggled inside a form or workspace.
- Signup/login switching retains the selected journey and remounts the fictional form. Back returns to that role's start; Back again reaches the chooser. Leaving a workspace unmounts its session-only form/search state.
- Only customers have guest discovery. The customer component contains search and sample profiles. CleanerWorkspace mounts onboarding and future availability information, and does not mount the discovery component or issue its requests.
- Cleaners retain control of rates, service areas and voluntary future booking acceptance. Availability and bookings remain explicitly pending.

## Boundaries

Navigation is not an authentication or authorization boundary. The API remains synthetic and publicly callable on the configured local demo host. Account fields still accept fictional sample data only. Real role claims, ownership checks, account recovery, secure storage and authorization tests are pending server work. No real identities, payments, verification claims, database migrations or deployment were introduced.

Nunito is bundled locally (Expo font package / SIL OFL); the dashboard hosts its own font file. No third-party font request is made by a running client. The logo is a vector adaptation of the supplied reference, shared across clients and native assets.

## Verification checkpoint

41 unit tests, lint and workspace typechecks passed. API and dashboard production builds passed. Four browser screenshots verify the updated dashboard at 1440x1100 and 390x844; assertions cover Nunito heading font, exact teal accent, navigation, profile disclosure, synthetic profiles and no narrow-page overflow. An initial browser timeout during concurrent builds passed on retry with a longer harness timeout.

API dev startup originally failed because tsx did not load the decorator-enabled build tsconfig. The dev command now explicitly selects it; startup and /health returned successfully on an isolated test port. Compiled API continues serving the three fictional profiles on loopback 4001.

Native release build passed in 6m 21s (316 tasks), installed and cold-launched. Physical navigation checks passed for both role paths, role-preserving account switching, customer-only guest entry and hardware Back. Actual white splash captured. Device testing found misleading customer placeholders in cleaner signup and a faint postcode placeholder; the final APK refresh built in 2m 48s, installed and the updated screenshots confirm both fixes. Mobile typecheck and lint passed again. The font import now bundles only the requested 700 face. The native customer discovery screen reports a network error against the loopback HTTP API; this networking check is not counted as passed. Expo Go auto-updated to SDK 58, so the SDK 55 source is being verified in a local native release variant. Do not treat older brand-* screenshots as evidence for this revision.

## Remaining

Owner review, real authentication/server permissions, persisted profiles/mock review, availability and voluntary booking requests, approved payment flows, iOS, TalkBack/large-font checks, production HTTPS networking and dependency remediation.

## Current screenshots

- [Journey chooser](screenshots/journey-mobile-choose.png)
- [Actual white native splash](screenshots/journey-mobile-native-splash.png)
- [Cleaner start](screenshots/journey-mobile-cleaner-entry.png)
- [Cleaner signup](screenshots/journey-mobile-cleaner-signup.png)
- [Cleaner workspace](screenshots/journey-mobile-cleaner-workspace.png)
- [Customer start](screenshots/journey-mobile-customer-entry.png)
- [Customer login](screenshots/journey-mobile-customer-login.png)
- [Customer workspace / network error state](screenshots/journey-mobile-customer-workspace.png)
- [Desktop dashboard](screenshots/journey-admin-desktop.png)
- [Narrow dashboard](screenshots/journey-admin-narrow.png)
- [Expanded admin profile](screenshots/journey-admin-profile.png)
- [Admin verification placeholder](screenshots/journey-admin-verification-placeholder.png)

## Onboarding layout revision

The January light-surface refactor supersedes the earlier chooser/entry layout. Shared tokens and components remove the duplicate mark, tighten spacing, align controls and standardize the footer without changing the route reducer. See [onboarding polish and current screenshots](ONBOARDING_POLISH.md).

## Workspace expansion - 2 January 2027

Workspace entry now opens role-specific tabs and reversible detail navigation. The original API customer search remains reachable from Discover; the existing cleaner profile editor remains reachable from Today/Account. Recovery retains the login role. See [current screen inventory, navigation and evidence](PRODUCT_SCREENS.md). Earlier native screenshots are historical; this expansion was verified in Expo web with no phone connected.
