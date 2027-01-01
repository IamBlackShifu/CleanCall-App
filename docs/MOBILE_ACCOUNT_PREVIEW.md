# Mobile welcome and account preview

This slice introduces the CleanCall launch mark, branded welcome screen, login and signup forms, and entry to the existing demo customer/cleaner workspace. It uses the established navy, teal and aqua design. The entry point is `apps/mobile/index.js`; `WelcomeFlow` manages only in-memory navigation. The platform launch image is configured in `app.json` and requires a native build to verify its exact appearance (Expo Go may show its own splash).

## Preview scope, not identity

- Both customer and cleaner roles can be rehearsed with reserved `@example.test` addresses and the published test password filled by **Fill sample details**. Signup checks a fictional display name and matching password confirmation.
- Invalid fields have inline errors; password visibility is toggleable; account pages can be switched or exited, and guest discovery bypasses the form. Returning to welcome clears the form and workspace state.
- There is no authentication request, session token, persistence, registration record, password recovery implementation, identity verification, or server authority. Do not enter real personal details or passwords. Roles are visual preview choices, not permissions. The existing demo discovery API does not receive these fields. Production identity/provider selection, secure role enforcement, recovery, privacy/data retention and abuse safeguards remain M2 gates.

## Local QA

1. From the repository root, `npm ci`, `npm run build:contracts`, `npm run dev:api`, and `npm run dev:mobile` in separate terminals as documented in [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md). For Windows physical Android USB setup see [ANDROID_SMOKE.md](ANDROID_SMOKE.md).
2. Cold start: check the native launch art (a native development build, not Expo Go) and in-app welcome screen at small and large display sizes. Verify all three actions remain reachable with large text.
3. Login: submit empty fields, check errors, fill sample details, toggle visibility, continue as customer. Verify discovery still works; return to welcome and verify no fields are retained. Repeat as cleaner.
4. Signup: choose cleaner, fill details, change the confirmation to an incorrect value, verify rejection, restore sample details and continue. Return, switch between signup/login and verify form values are cleared. Try a non-demo email or name and verify rejection. Guest must enter customer discovery without credentials.
5. Check Android hardware back, keyboard overlap and scroll, TalkBack/VoiceOver labels, visible focus, and portrait tablet layout. Test tabs after entering the workspace. If simultaneously reviewing the separate cleaner onboarding PR, confirm role entry reaches its rehearsal and return-to-welcome clears it too.
6. Verify no network request contains form data. The existing fictional discovery request may begin when the workspace mounts. Do not test with real accounts.

Automated checks: `npm run test -w @cleancall/mobile` (validation coverage), `npm run typecheck`, `npm run lint`. A real device/native launch and accessibility review remain necessary before owner integration.
