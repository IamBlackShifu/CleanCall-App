# Onboarding visual polish - 1 January 2027

## Delivered

- One compact logo/tagline header; removed the duplicate central pin from the journey chooser. The headline and cards now follow a fixed spacing scale.
- Shared white surface, dark status bar, Nunito 700 headings, 16px control corners, 1px borders, icon containers and arrow columns across role selection and both entry screens.
- Navy title, subtitle and icons on the teal customer card; 6px title/subtitle gap. Solid pressed fills preserve foreground contrast.
- Primary and secondary actions share padding, minimum height and text/arrow alignment. Customer demo is a centred tertiary action with a 48dp minimum target.
- Contextual CUSTOMER PORTAL label, compact choice/rates/workplace strip and centred cleaning illustration. No flexible spacer pushes the actions away from their description. The cleaner entry uses the same components and role-specific copy.
- One safe-area footer component with the exact text: Development preview ? No live bookings. Content scrolls independently above it.
- Theme tokens live in apps/mobile/src/onboarding/theme.ts; shared controls/layout in Primitives.tsx; screen composition in Screens.tsx. WelcomeFlow retains routing/account behavior. No route/reducer changes.

The value strip describes the preview without claiming completed vetting, insurance or live booking. No database, payment, authorization or infrastructure change.

## Checks actually executed

- Mobile TypeScript check: passed.
- Repository ESLint: passed.
- Mobile unit tests: 19 passed, 0 failed, including the four existing journey tests.
- Native Android arm64 release variant: BUILD SUCCESSFUL in 2m 39s; 316 tasks (10 executed, 306 up-to-date). Installed and cold-launched on the connected phone using local development signing.
- Physical navigation: cleaner signup/workspace, cleaner login-to-signup role retention, customer login/workspace, customer-only guest entry and hardware Back passed. The pre-existing native loopback HTTP discovery error remains; this is not an API networking pass.
- Computed text contrast: navy/teal 5.17:1; navy/pressed teal 4.76:1; navy/pale blue 10.40:1; slate/mist footer 5.48:1; slate/white 5.81:1. All exceed 4.5:1. This is a colour check, not a full accessibility audit.
- Android accessibility-tree geometry: one header lockup, identical footer text and contextual label passed. Primary/secondary bounds share x=41..679 and height=95px; tertiary height=82px at 272dpi (48.2dp). Secondary pressed-state screenshot captured and inspected.
- Screen captures inspected for hierarchy, unclipped labels, aligned arrows, consistent surfaces and safe-area footer.

## Screenshots

- [Role selection](screenshots/onboarding-mobile-choose.png)
- [Customer entry](screenshots/onboarding-mobile-customer-entry.png)
- [Customer secondary pressed state](screenshots/onboarding-mobile-customer-pressed.png)
- [Cleaner entry](screenshots/onboarding-mobile-cleaner-entry.png)
- [Cleaner signup](screenshots/onboarding-mobile-cleaner-signup.png)
- [Cleaner workspace](screenshots/onboarding-mobile-cleaner-workspace.png)
- [Customer login](screenshots/onboarding-mobile-customer-login.png)
- [Customer workspace / existing network error](screenshots/onboarding-mobile-customer-workspace.png)

Earlier journey-* captures remain the before-state for this layout revision. Admin and native splash are unchanged by this slice.

## Pending review

Owner visual review before integration; iOS, smaller displays, larger text and TalkBack remain unverified. Manually check scrolling on short displays and long translated text before release. Native HTTPS networking and real identity/permissions remain separate pending work; see [done and pending](DEVELOPMENT_STATUS.md).
