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
