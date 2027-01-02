# Product screen inventory and wiring plan

Updated 2 January 2027. Owner direction: make substantial progress on UI, navigation and the remaining screens before connecting business logic. No phone was connected for this pass. Everything below is a synthetic, session-only design preview, not a functioning marketplace.

## Direction taken

Continue the existing unmerged UI draft (PR #14). Keep separate customer and cleaner workspaces, shared teal/navy/white tokens, Nunito headings, labelled cleaning icons, readable cards and a fixed safe-area tab bar/footer. Use the same React Native components on Expo web for review instead of building a separate mock website. Default discovery uses explicit offline samples so reviewing screens does not depend on the API. The previous API discovery remains accessible under Discover > API discovery preview.

The customer chooses a cleaner. Request acknowledgement precedes the cleaner response; payment remains unavailable. Cleaner accept/decline is a separate local rehearsal and never changes a customer record or unlocks money movement. There are no ratings, completed vetting claims, actual available slots, invented fees or legal terms.

## Screen inventory

| Area / screen | What works in this preview | Pending wiring |
| --- | --- | --- |
| Role chooser, role entry, signup/login | Existing isolated customer/cleaner routes and fictional validation | Identity provider, sessions, secure recovery and server permissions |
| Password recovery | Dedicated screen, role retained, Back returns to same login | Recovery request/confirmation, token expiry, abuse controls |
| Customer Discover | Offline profiles, area/service filters and empty state | Approved searchable profiles, real coverage, loading/error adapters |
| Cleaner profile | Biography, scope, sample rate/areas, save toggle | Profile media, evidence-aware status, real availability |
| Saved cleaners | Session shortlist, removal and empty state | Account-owned persistence |
| Request details | Service, sample UK date/slot, duration choices | Slot service, conflicts, address permission, pricing agreement |
| Request review / acknowledgement | Consistent selected details, integer-pence cleaning subtotal, sample send | Server request creation/idempotency, approved fees/tax/terms, notifications |
| Bookings / booking detail | Upcoming example, empty past/cancelled views, detail links | Status machine, history, permissions, acceptance/expiry |
| Change/cancel information | Navigation to discussion/support | Reviewed cancellation/rescheduling terms and server transitions |
| Visit completion | Honest not-delivered state, concern/review navigation | Both-party confirmation, disputes and payout prerequisites |
| Payment information / receipt | Explicitly unavailable; no card forms or fabricated receipts | Approved provider flow, ledger, receipts, reconciliation/refunds |
| Feedback | Completion prerequisite and unavailable submission | Two-way reviews, moderation and eligibility |
| Places | Empty homes/workplaces state and privacy context | Protected address CRUD, retention and disclosure controls |
| Customer Inbox / conversation | Fictional thread and fixed sample reply | Messaging service, ownership, delivery, abuse reporting |
| Cleaner Today | Profile readiness and work shortcuts | Account-specific summary, real request counts |
| Cleaner Requests / detail | Fixed request, voluntary accept/decline/reset simulation | Concurrency-safe acceptance, decline/expiry and agreed scope |
| Cleaner Availability | Days/period choices retained across tabs; local save feedback | Exact slots, exceptions, Europe/London DST, publication and conflicts |
| Cleaner Earnings / payout | Honest zero-transaction states and setup explanation | Provider onboarding, earnings ledger, commission/payout records |
| Cleaner profile / edit | Public-profile example plus existing rates/areas onboarding rehearsal | Database persistence and protected profile updates |
| Verification checklist | Not-submitted state and missing evidence | Approved requirements/providers, private uploads and review |
| Account (each role) | Role-specific menu, leave/reset preview | Real profile/contact editing, session management |
| Notifications | Example update, preferences link | Event delivery/read state and push/email consent |
| Preferences/privacy | Local update toggle; honest no-account state | Real preferences, export/deletion and reviewed notices |
| Help / support | Explanations, topic selection, acknowledgement example | Monitored ticketing, escalation and specialist-approved policies |
| Admin overview/directory | Existing synthetic API profiles and filter/disclosure | Authenticated server roles and real operational metrics |
| Admin bookings | Status filters, inspect/close fictional detail | Protected booking queries, audit and operational actions |
| Admin verification | Missing-evidence checklist, local follow-up note | Evidence permissions, specialist decisions, approval gates |
| Admin payments | Empty payment/payout/refund views and prerequisites | Financial provider, immutable ledger, reconciliation and roles |
| Admin support | Fictional case inspection and local review marker | Tickets, disputes, response delivery and escalation |
| Admin activity | Local simulation notes retained across sections | Immutable server audit with authenticated actor/time |
| Admin settings | Local notification toggle; unconfigured access/privacy | Permission-protected settings and retention policy |

## Navigation map

```mermaid
flowchart TD
  Choose[Choose journey] --> Customer[Customer entry]
  Choose --> Cleaner[Cleaner entry]
  Customer --> CA[Customer account preview]
  Customer --> Discover[Discover]
  CA --> Discover
  Cleaner --> CLA[Cleaner account preview]
  CLA --> Today[Cleaner Today]
  CA --> Recovery[Role-specific recovery preview]
  CLA --> Recovery
  Discover --> Profile[Cleaner profile and saved list]
  Profile --> Request[Request details]
  Request --> Review[Review and simulated acknowledgement]
  Review --> Booking[Booking detail]
  Booking --> Info[Payment / receipt / change / completion information]
  Today --> Requests[Requests and voluntary response simulation]
  Today --> Availability[Availability]
  Today --> Earnings[Earnings and payout information]
  Today --> Onboarding[Profile edit and verification checklist]
  Discover --> Shared[Inbox / Account / Help]
  Today --> Shared
```

Customer tabs: Discover, Bookings, Inbox, Account. Cleaner tabs: Today, Requests, Availability, Earnings, Account. Detail Back returns through the in-app stack; root Back/Leave returns to that role's entry. Tab selection resets the detail stack. Role routes are allowlisted by a tested pure reducer; this is **not server authorization**. Workspace state is lost on exit/reload. Browser URL/deep-link/history routing is not implemented. Native hardware Back uses the same stack but has not been tested on a device for this revision.

## Implementation boundaries

- `apps/mobile/src/product-navigation.ts`: role-aware in-app history; tests cover role isolation and Back/tab behavior.
- `apps/mobile/src/product/`: workspace shell, customer/cleaner/shared screens, UI primitives and explicit sample fixtures.
- `apps/mobile/src/journey.ts`: top-level role/account routes, now including recovery.
- `apps/admin/components/OperationsPreview.tsx`: isolated operational layouts and local simulation state; no mutation API.
- Expo-compatible `react-dom`, `react-native-web` and Metro runtime enable browser review. Expo regenerated its mobile TypeScript include configuration and removed the generated expo-env declaration; the resulting configuration was typechecked.
- Existing API/database and account/onboarding validation remain. No migration, production setting, payment integration or deployment.

A sample booking reflects the currently selected draft; it is not durable history. Cleaner sample responses and admin notes are independent fixtures. These intentionally avoid pretending that cross-role synchronisation exists. Session preferences in the product workspace clear when leaving it; the separate legacy API preview may remount screen-local state on return. Do not use UI state as a real decision or transaction record.

## Validation and screenshots

Executed locally: repository lint; all workspace typechecks; all 45 unit tests (API 7, mobile 23, contracts 12, database 3), including role-stack and recovery tests. Admin production build and Expo production web export passed. A test import typo and malformed display separators were caught and corrected before the final checks. QA scripts were also linted after replacing an unsupported conditional expression. The initial browser attempt ran before the export existed and was rerun successfully.

Browser automation uses actual compiled mobile components and the admin build. It exercises sample filters/empty state, saved profiles, request planning/estimate, gated payment/review, role-specific navigation, local conversation/support, cleaner responses, availability persistence and admin booking/review/support/activity. Layout checks cover mobile 320x568, 390x844, wide 1280x900 and admin 1440x1100/390x844. These are browser measurements, not native Android/iOS proof.

Repeatable scripts: `scripts/qa/product-mobile-web.mjs` and `scripts/qa/product-admin-web.mjs`. They connect to an **isolated** Chromium debug profile at `CDP_URL` (default http://127.0.0.1:9224); do not point them at your personal browser. Serve an Expo web export on `MOBILE_PREVIEW_URL` (default http://127.0.0.1:8086); run the admin preview on `ADMIN_PREVIEW_URL` (default http://127.0.0.1:3003). Run scripts from the repository root. They write `product-web-*` captures under `docs/screenshots`.

Commands used: `npm run lint`, `npm run typecheck`, `npm test`, `npm run test -w @cleancall/mobile`, `npm run build -w @cleancall/admin`; from apps/mobile, `npx expo export --platform web --output-dir ../../.playwright/product-web`. Serve the export with a local static server. No phone build/install was attempted this pass.

## Remaining delivery order

1. Owner screen/navigation review, native Android/iOS and keyboard/screen-reader/larger-font testing; deep-link/browser history design. Revisit layout density and approved content after review.
2. Choose auth provider; implement server identity/ownership and test permissions before real data collection.
3. Persist protected customer/cleaner profiles, saved cleaners, preferences and addresses; approved verification/evidence workflow and audited admin access.
4. Real availability, request lifecycle, concurrency/DST, controlled messaging and notifications.
5. Specialist-reviewed payment/cancellation/consumer flow, ledger/webhooks/refunds/receipts and payout controls.
6. Delivery confirmation, two-way reviews, disputes/support and durable operator audit.
7. Privacy/retention/DPIA, dependency fixes, security and accessibility review, backup/restore and pilot approval.

Legal documents, actual checkout/provider onboarding, real evidence upload, functional refunds and exports intentionally remain unavailable. The UI inventory does not mark these business capabilities complete. Recurring bookings, multi-city features and advanced analytics remain outside MVP.

## Screenshot index

All captures below are browser evidence, including narrow mobile-sized viewports. Native verification remains pending.

- [Admin audit](screenshots/product-web-admin-audit.png)
- [Admin booking](screenshots/product-web-admin-booking.png)
- [Admin narrow](screenshots/product-web-admin-narrow.png)
- [Admin payments](screenshots/product-web-admin-payments.png)
- [Admin review narrow](screenshots/product-web-admin-review-narrow.png)
- [Admin review](screenshots/product-web-admin-review.png)
- [Admin settings](screenshots/product-web-admin-settings.png)
- [Admin support](screenshots/product-web-admin-support.png)
- [Cleaner availability](screenshots/product-web-cleaner-availability.png)
- [Cleaner declined](screenshots/product-web-cleaner-declined.png)
- [Cleaner earnings](screenshots/product-web-cleaner-earnings.png)
- [Cleaner onboarding](screenshots/product-web-cleaner-onboarding.png)
- [Cleaner payout](screenshots/product-web-cleaner-payout.png)
- [Cleaner profile](screenshots/product-web-cleaner-profile.png)
- [Cleaner request](screenshots/product-web-cleaner-request.png)
- [Cleaner small](screenshots/product-web-cleaner-small.png)
- [Cleaner today](screenshots/product-web-cleaner-today.png)
- [Cleaner verification](screenshots/product-web-cleaner-verification.png)
- [Cleaner wide](screenshots/product-web-cleaner-wide.png)
- [Conversation](screenshots/product-web-conversation.png)
- [Customer account](screenshots/product-web-customer-account.png)
- [Customer booking](screenshots/product-web-customer-booking.png)
- [Customer changes](screenshots/product-web-customer-changes.png)
- [Customer completion](screenshots/product-web-customer-completion.png)
- [Customer discover](screenshots/product-web-customer-discover.png)
- [Customer empty](screenshots/product-web-customer-empty.png)
- [Customer feedback](screenshots/product-web-customer-feedback.png)
- [Customer payment](screenshots/product-web-customer-payment.png)
- [Customer places](screenshots/product-web-customer-places.png)
- [Customer profile](screenshots/product-web-customer-profile.png)
- [Customer receipt](screenshots/product-web-customer-receipt.png)
- [Customer request](screenshots/product-web-customer-request.png)
- [Customer review](screenshots/product-web-customer-review.png)
- [Customer saved](screenshots/product-web-customer-saved.png)
- [Customer sent](screenshots/product-web-customer-sent.png)
- [Help](screenshots/product-web-help.png)
- [Notifications](screenshots/product-web-notifications.png)
- [Recovery](screenshots/product-web-recovery.png)
- [Settings](screenshots/product-web-settings.png)
- [Support](screenshots/product-web-support.png)
