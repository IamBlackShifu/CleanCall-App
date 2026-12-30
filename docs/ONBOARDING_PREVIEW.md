# Cleaner onboarding rehearsal

This mobile slice starts M2 UX work using a fixed fictional identity. On the cleaner tab, choose a sample hourly rate and outward postcode areas, review the values, then preview a pending application. Edit and reset are available. Rates use integer pence; areas are normalised and deduplicated. Zero/negative/over-precise rates, empty/malformed areas and full postcodes are rejected. The input bounds (nine pound digits, ten areas) are preview technical limits, not marketplace pricing policy.

Nothing is submitted, persisted, verified or added to discovery. Leaving the tab or reloading clears the session. No name, contact, address, identity document, availability or banking fields exist. Coverage validation is syntactic only, not a claim of real geographic coverage. No automatic approval or booking action exists.

## Acceptance and validation

- Cleaner controls rate and areas; reviewed values are invalidated on edit.
- A pending simulation requires a valid review; repeated taps cannot create extra applications.
- Six new model tests cover money precision/invalid values, area validation/deduplication, state transitions, stale snapshot invalidation and reset.
- Mobile tests: 10 passed including the four existing search lifecycle tests. Mobile typecheck and repository lint passed before device QA; final checks are recorded in the PR.
- Physical Android (30 December): edit -> review showed GBP 20.00 and E1/E2, pending notice rendered, leaving/re-entering the tab reset the simulation, and zero rate was blocked with an inline error. A first coordinate-based validation attempt missed the button after keyboard dismissal; retry using current UI bounds passed. Currency punctuation found during QA was corrected.
- Screenshot: [pending Android preview](screenshots/onboarding-pending-android.png). Expo's developer overlay is visible; it is not product navigation.
- Full TalkBack, iOS, small-screen/large-font and updated admin browser QA remain pending. Expo still warns about deprecated SafeAreaView and offline DevTools/manifest assets.

## Next real vertical slice

Choose and document the identity adapter, then implement authenticated customer/cleaner roles with ownership tests, persisted profile editing and an isolated mock vetting adapter. Add server-side disclosure rules so pending/rejected/needs-information profiles cannot appear in real discovery. The local reducer in this preview is not a security boundary and must never be reused as proof of authentication or vetting.

Final local checks: all 32 repository unit tests passed, mobile typecheck passed, repository lint passed and git diff --check passed. Android Metro bundle compiled and the physical-device checks above passed.
