# Cleaning identity and launch screen

Historical verification below covers the December artwork. The owner's 1 January palette, Nunito and pin/drop/sparkle revision is tracked in ROLE_JOURNEYS.md and VISUAL_DESIGN.md; journey-* screenshots identify the updated UI.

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

The native release build result is recorded in the final PR handoff. Expo Go cannot fully reproduce the release splash: https://docs.expo.dev/versions/v55.0.0/sdk/splash-screen/ . iOS launch, Android launcher masks on multiple devices, TalkBack and large-font QA remain pending. The deprecated React Native SafeAreaView has been replaced with SDK-compatible safe-area-context; offline DevTools warnings remain; native prebuild also reports the existing light-style setting needs expo-system-ui for enforcement.

## Screenshots from testing

- [Native Android splash](screenshots/brand-mobile-native-splash.png)
- [Native Android welcome (safe-area correction verified)](screenshots/brand-mobile-native-welcome.png)
- [Native Android sample login](screenshots/brand-mobile-native-login.png)
- [Expo Go welcome](screenshots/brand-mobile-welcome.png)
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

Native build note: the first Gradle 9 attempt failed during toolchain resolution with IBM_SEMERU because React Native's pinned Foojay 0.5.0 cannot provision on Gradle 9. An existing JDK 17 was located and selected for the retry; no framework or Gradle-plugin dependency was patched. An earlier build was cancelled to refresh the source snapshot when develop advanced. See https://github.com/reactwg/react-native-releases/issues/1349 for the upstream compatibility report. The subsequent short-path native build passed, as recorded below.

Production Android JavaScript export passed after integration (Hermes bundle and static splash asset). Native asset checks confirm 1024x1024 app/adaptive icons and a 512x512 splash mark; the app icon is RGB/opaque while adaptive and splash layers preserve transparency. This does not substitute for installing and testing the native APK.

## Native verification result ? 31 December 2026

After resolving the JDK and Windows path issues, the clean short checkout on drive D completed :app:assembleRelease successfully in 26m 2s, with 277 tasks executed. The arm64 APK installed successfully on the physical phone. Cold launch reported Status: ok and reached the welcome screen; the captured run took 1.823 seconds according to Android's activity launch report. Actual splash and welcome screenshots above were visually inspected. These are native release-variant evidence, using local development signing, not store distribution.

Screen recording failed with device encoder error -38, including a lower-resolution attempt. Sequential ADB screenshots captured the launch instead. An initial exact welcome-text assertion failed after the UI moved to the workspace. Following the corrected build, the welcome heading/account action assertions and login -> hardware Back -> welcome check passed.

The first native screenshots exposed welcome content overlapping Android system bars. Added a stable root SafeAreaProvider with initial window metrics and replaced core SafeAreaView across welcome, account, workspace and composition screens with react-native-safe-area-context ~5.6.2. Lint, typechecks and all 37 tests passed again. The corrected native rebuild passed in 9m 34s (316 tasks: 222 executed, 94 up-to-date), installed, and repeated cold launch reported 1.636 seconds. Native welcome and login screenshots confirm content clears both system bars. The native screenshots linked above are from this corrected build. A locked phone initially prevented final capture; the owner unlocked it and verification continued. Lock-screen and notification-banner captures were excluded from Git. Native API networking, iOS, TalkBack, large fonts and multiple launcher masks remain unverified. Existing Expo Go journey checks still apply only to that environment.

Safe-area implementation follows the [Expo SDK 55 reference](https://docs.expo.dev/versions/v55.0.0/sdk/safe-area-context/). Insets are measured by the native library rather than fixed pixel offsets.

The safe-area rebuild exposed an additional long path in the Gradle cache. A short D:/cc-gradle cache path plus resetting stale generated .ninja_deps files resolved it without framework patches; see ANDROID_SMOKE.md.
