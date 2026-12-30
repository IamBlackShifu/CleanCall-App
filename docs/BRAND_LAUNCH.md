# Cleaning identity and launch screen

Branch: feat/cleaning-brand-launch, based on reviewed develop. This is independent of the onboarding rehearsal in PR #11; that feature remains preserved on its own branch.

## Behaviour

- Shared original outline icons for mobile and admin: cleaning sparkle/C mark, spray bottle, home, office, search, coverage pin and semantic task/navigation icons.
- Mobile role tabs, service chips, search action, coverage, notices and cleaner introduction use icons with visible labels. Admin navigation, metrics, placeholders and browser tab use the same visual language.
- Native launch configuration: navy #102d4e, aqua #83ddd2 mark, 200-point configured image width, matching dark appearance. App icon, Android adaptive foreground and monochrome layer are included. The adaptive artwork stays inside the central safe zone.
- No artificial startup wait and no network-dependent splash lock. Expo's normal ready-to-render lifecycle dismisses the native screen.
- Development-only Preview splash screen control shows the composition and supports both Back to CleanCall and Android hardware Back. It is not part of the production flow and does not prove release launch timing.

## Assets

@cleancall/design contains the paths and colours. Run npm run assets:brand at the repository root to regenerate PNG assets and the dashboard SVG icon using the pinned Sharp development dependency. No external fonts or image services are needed at startup.

## Executed verification

Lint, all workspace typechecks, all 26 unit tests and contracts/API/admin production builds passed. Expo configuration introspection and isolated Android prebuild passed, including the generated splash theme and navy colour resources. Physical Android Expo Go bundled and rendered the mobile screens; cleaner-tab navigation, composition preview and hardware Back passed.

Browser checks passed at 1440x1100 and 390x844: three synthetic profiles loaded, all six navigation icons present alongside labels, cleaner navigation and native profile disclosure worked, verification remained a labelled future-feature placeholder, and the narrow page had no horizontal overflow. An initial CSS assertion expected inline-flex, but browser blockification correctly computed flex; the assertion was corrected to check actual visibility and width. No product workaround was needed.

The native release build result is recorded in the final PR handoff. Expo Go cannot fully reproduce the release splash: https://docs.expo.dev/versions/v55.0.0/sdk/splash-screen/ . iOS launch, Android launcher masks on multiple devices, TalkBack and large-font QA remain pending. Existing SafeAreaView deprecation and offline DevTools warnings remain; native prebuild also reports the existing light-style setting needs expo-system-ui for enforcement.

## Screenshots from testing

- [Mobile home](screenshots/brand-mobile-home.png)
- [Cleaner introduction](screenshots/brand-mobile-cleaner.png)
- [Launch composition preview (not native release evidence)](screenshots/brand-mobile-splash-preview.png)
- [Desktop dashboard](screenshots/brand-admin-desktop.png)
- [Expanded profile](screenshots/brand-admin-profile.png)
- [Verification placeholder](screenshots/brand-admin-verification-placeholder.png)
- [Narrow dashboard](screenshots/brand-admin-narrow.png)

Screenshots show synthetic data only. Expo developer controls may be visible; they are not product navigation. No authentication, verification or payment status changes; no migration or deployment.
