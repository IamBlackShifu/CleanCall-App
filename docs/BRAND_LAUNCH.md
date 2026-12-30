# Cleaning identity and launch screen

Branch: feat/cleaning-brand-launch, PR #14. The owner merged PRs #11 and #12 while this work was in progress. The feature now incorporates reviewed develop at db5ceb5 and preserves the welcome, sample login/signup and onboarding flows.

## Behaviour

- Shared original outline icons for mobile and admin: cleaning sparkle/C mark, spray bottle, home, office, search, coverage pin and semantic task/navigation icons.
- Mobile welcome/login/signup, role tabs, service chips, search action, coverage, notices and cleaner onboarding use icons with visible labels. Admin navigation, metrics, placeholders and browser tab use the same visual language.
- Native launch configuration: navy #102d4e, aqua #83ddd2 mark, 200-point configured image width, matching dark appearance. App icon, Android adaptive foreground and monochrome layer are included. The adaptive artwork stays inside the central safe zone.
- No artificial startup wait and no network-dependent splash lock. Expo's normal ready-to-render lifecycle dismisses the native screen.
- Development-only Preview splash screen control shows the composition and supports both Back to CleanCall and Android hardware Back. It is not part of the production flow and does not prove release launch timing.

## Assets

@cleancall/design contains the paths and colours. Run npm run assets:brand at the repository root to regenerate PNG assets and the dashboard SVG icon using the pinned Sharp development dependency. No external fonts or image services are needed at startup.

## Executed verification

Initial lint, workspace typechecks, 26 unit tests and contracts/API/admin production builds passed. After integrating owner-merged welcome/onboarding, lint, workspace typechecks and all 37 unit tests passed. Expo configuration introspection and isolated Android prebuild passed, including the generated splash theme and navy colour resources. Physical Android Expo Go bundled and rendered the integrated screens. Welcome -> cleaner sample signup -> onboarding, login -> customer discovery, guest discovery, composition preview -> workspace Back -> welcome Back all passed. The parent welcome handler now defers workspace Back events to App so it cannot intercept the splash preview.

Browser checks passed at 1440x1100 and 390x844: three synthetic profiles loaded, all six navigation icons present alongside labels, cleaner navigation and native profile disclosure worked, verification remained a labelled future-feature placeholder, and the narrow page had no horizontal overflow. An initial CSS assertion expected inline-flex, but browser blockification correctly computed flex; the assertion was corrected to check actual visibility and width. No product workaround was needed.

The native release build result is recorded in the final PR handoff. Expo Go cannot fully reproduce the release splash: https://docs.expo.dev/versions/v55.0.0/sdk/splash-screen/ . iOS launch, Android launcher masks on multiple devices, TalkBack and large-font QA remain pending. Existing SafeAreaView deprecation and offline DevTools warnings remain; native prebuild also reports the existing light-style setting needs expo-system-ui for enforcement.

## Screenshots from testing

- [Welcome](screenshots/brand-mobile-welcome.png)
- [Sample signup](screenshots/brand-mobile-signup.png)
- [Sample login](screenshots/brand-mobile-login.png)
- [Mobile home](screenshots/brand-mobile-home.png)
- [Cleaner onboarding](screenshots/brand-mobile-cleaner.png)
- [Launch composition preview (not native release evidence)](screenshots/brand-mobile-splash-preview.png)
- [Desktop dashboard](screenshots/brand-admin-desktop.png)
- [Expanded profile](screenshots/brand-admin-profile.png)
- [Verification placeholder](screenshots/brand-admin-verification-placeholder.png)
- [Narrow dashboard](screenshots/brand-admin-narrow.png)

Screenshots show synthetic data only. Expo developer controls may be visible; they are not product navigation. No authentication, verification or payment status changes; no migration or deployment.

Native build note: the first Gradle 9 attempt failed during toolchain resolution with IBM_SEMERU because React Native's pinned Foojay 0.5.0 cannot provision on Gradle 9. An existing JDK 17 was located and selected for the retry; no framework or Gradle-plugin dependency was patched. An earlier build was cancelled to refresh the source snapshot when develop advanced. See https://github.com/reactwg/react-native-releases/issues/1349 for the upstream compatibility report. Native build completion is recorded separately; prebuild/config success is not release verification.

Production Android JavaScript export passed after integration (Hermes bundle and static splash asset). Native asset checks confirm 1024x1024 app/adaptive icons and a 512x512 splash mark; the app icon is RGB/opaque while adaptive and splash layers preserve transparency. This does not substitute for installing and testing the native APK.

## Native verification checkpoint

The JDK 17 retry passed toolchain configuration, installed the required NDK 27.1.12297006 using the SDK's existing accepted licence, and reached native compilation. It then failed in Ninja/CMake because generated react-native-svg/expo-modules-core paths in the nested worktree exceed Windows' 260-character limit. No APK was produced. Verification is continuing in a separate short checkout on drive D with its own dependencies; the original worktree and other projects remain intact.
