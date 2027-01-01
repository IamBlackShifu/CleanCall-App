# Physical Android smoke check — 2026-12-29

Owner-authorised Expo Go replacement installed SDK-55-compatible Expo Go 55.0.7 on the connected Android phone. The previously installed 58.0.7 rejected downgrade; it was uninstalled only after explicit owner approval.

API runs on loopback 4001, Metro on 8082. USB setup:

```powershell
adb reverse tcp:4001 tcp:4001
adb reverse tcp:8082 tcp:8082
$env:EXPO_PUBLIC_API_URL='http://127.0.0.1:4001'
$env:NODE_OPTIONS='--dns-result-order=ipv4first'
# From apps/mobile:
npx expo start --localhost --port 8082 --android
```

IPv4 preference matters on this Windows host: initial localhost binding used ::1 and the phone could not reach Metro over adb reverse. After correction, Android bundle compilation succeeded and the physical phone displayed CleanCall with 3 synthetic profiles. Entering E1 and submitting displayed 2 profiles (Alex and Sam). Cleaner introduction tab was inspected. This validates the reviewed demo baseline plus database-seed branch; it does not validate unmerged PRs #5–#8.

Remaining warnings: Expo reports react-native 0.83.2 should align to 0.83.10 and @types/react should align to ~19.2.10; deprecated SafeAreaView; remote DevTools/assets download warnings. These were not silently upgraded during database validation. App launch and API filtering worked despite the warnings. Device-specific identifiers and screenshots are not committed.

Database migration and repeat-seed smoke passed separately against disposable localhost:55432/cleancall, schema cleancall_demo. Phone discovery still uses the synthetic API fixture list, not the PostgreSQL seed.

## Native launch verification workflow

Use a separate, clean checkout near the drive root on Windows (for example D:/cc-native). The deeply nested worktree caused Ninja/CMake paths longer than 260 characters. Select an installed JDK 17 through JAVA_HOME: with Gradle 9, the React Native 0.83 toolchain downloader can fail with IBM_SEMERU if it cannot find JDK 17 locally. Keep the normal Android SDK configured in ANDROID_HOME. GRADLE_USER_HOME must also use a short path (for example D:/cc-gradle): adding safe-area-context exposed a second 260-character error inside cached React Native headers. On this host D:/cc-gradle is a junction to the existing D-drive cache, avoiding a second download. After changing the cache path, existing Ninja .ninja_deps files can retain old long header paths. Reset only those generated files inside the isolated checkout before rebuilding. Do not delete a cache junction recursively as part of cleanup.

1. Run npm ci and npm run build:contracts from that checkout.
2. In apps/mobile, run npx expo prebuild --platform android --no-install.
3. In its generated android directory, run gradlew.bat :app:assembleRelease -PreactNativeArchitectures=arm64-v8a --no-daemon --console=plain --max-workers=2 for the connected arm64 test phone. Use the actual target ABI for other devices.
4. Install the generated local test APK only after a successful build. Cold-start it and capture the native splash and welcome screen. Label screenshots separately from Expo Go or composition previews.

Generated native folders and signing-key formats are ignored by Git. app.json, config plugins and brand assets remain the source of truth. The generated release variant uses local development signing; it is not a store release or deployment approval. No production keystore or credentials belong in the repository. Expo Go remains the verified route for the loopback HTTP demo API; native release networking and production HTTPS are separate checks.

31 December result: the short-path JDK 17 build passed (26m 2s, 277 tasks), the arm64 APK installed, and its cold splash/welcome rendered. See BRAND_LAUNCH.md for native screenshots and the subsequently verified system-bar overlap correction. Device screenrecord returned encoder error -38; sequential adb exec-out screencap -p images provided launch evidence instead.

Final safe-area build: 9m 34s, 316 tasks (222 executed, 94 up-to-date). Install, repeat cold launch, welcome heading/account action, login and hardware Back to welcome passed. Captured native splash, welcome and login after the owner unlocked the phone; no lock-screen or notification-banner images are committed.

## 1 January journey/design revision

The separate customer/cleaner journeys and new palette, Nunito 700 and white splash built successfully (6m 21s), followed by the field-placeholder polish build (2m 48s). Both installed and cold-launched. Role navigation, account switching, customer-only guest and hardware Back passed on the phone. See ROLE_JOURNEYS.md and journey-* screenshots. Native customer discovery currently reports Network request failed against the loopback HTTP API; production HTTPS/native networking is not verified. Expo Go had updated to SDK 58, so these checks used the local SDK 55 APK with development signing.
