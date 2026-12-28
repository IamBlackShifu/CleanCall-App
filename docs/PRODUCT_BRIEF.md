# CleanCall — Product requirements brief

**Version:** 0.1 discovery draft | **Date:** 2026-12-28 | **Status:** Not yet signed off

## 1. Product and business model
CleanCall is a two-sided UK marketplace connecting households and businesses with independent cleaning professionals. It is a lead-and-booking platform and payments intermediary, earning an agreed commission on completed bookings. Its service contracts are intended to be between customer and cleaner. Legal characterization depends on actual operations, not just terms.

The source concept is titled *UK Cleaning Marketplace — Concept Overview (Draft for discussion)*. This document restates its intended scope while making assumptions and open decisions visible. Product sponsors must approve it before it becomes binding.

## 2. Target launch
- Launch in **one UK city** initially. City, target postcodes and initial customer segment are **TBD**.
- Supply-first acquisition: recruit and vet cleaners before accepting customer bookings.
- Research household, short-let / Airbnb host, office, and care-provider segments. Care/vulnerable-customer work requires especially careful policy and safeguarding review.
- Do not imply that a 3–4 month estimate in the concept is an agreed delivery deadline; re-estimate against final scope and team capacity.

## 3. Roles
| Role | Capabilities |
| --- | --- |
| Customer | Create account, manage address, search by postcode and availability, view cleaner profile and independently set rate, request booking, pay, message, confirm completion, review, report issue |
| Cleaner | Apply/onboard; create profile; select areas, rate and availability; accept or decline without penalty; message customers; mark job completed; view earnings/payout status; review customer |
| Admin / trust team | Review vetting status, handle reports/disputes, execute permitted refunds, view basic bookings/payment status, audit admin activity |
| Platform operations | Configure geographic launch and commission policy, review platform health, support users, manage third-party services |

Admin privileges must follow least privilege; sensitive vetting details should be vendor-managed when feasible.

## 4. MVP user journeys

### J1 — Onboard a cleaner
1. Cleaner registers and verifies contact information.
2. Cleaner supplies profile, preferred rate, coverage postcodes/areas, availability and required onboarding details.
3. Admin or trusted verification provider completes required identity/right-to-work checks; optional DBS status, if supported, is represented accurately.
4. Only approved profiles appear in discovery. Never claim a check has happened until its verified status is recorded.

### J2 — Customer discovers cleaner
1. Customer registers, adds service address or postcode and chooses date/time.
2. Results display eligible cleaners by service area and availability with clear prices set by cleaners.
3. Customer may view profiles/reviews and choose a cleaner; **no auto-allocation**.
4. Geography, availability, distance and verification status are validated on the server.

### J3 — Booking
1. Customer chooses cleaner and requests a timeslot with job details and quoted price.
2. Cleaner accepts or declines; **no decline penalty** or compulsory acceptance quota.
3. Following acceptance, customer completes in-app payment according to the signed-off funds-flow design.
4. Booking state changes are atomic and idempotent; both parties receive notifications.
5. Cleaner fulfils the service. Parties confirm/raise an issue. Reviews are optional and displayed, not used for hidden penalty scoring.

### J4 — Completion and financial settlement
1. Booking reaches an agreed completed state, or enters a dispute workflow.
2. Platform calculates its approved commission and fees transparently.
3. Stripe Connect or an approved alternative routes eligible payouts, accounting for refunds, disputes and reconciliation.
4. Support can view a traceable ledger and reason-coded refund/dispute actions.
5. **Payment authorization, capture, transfer and payout timing remain an open design/legal decision.** Stripe Connect is not automatically an escrow service.

## 5. Included in v1
- Customer and cleaner account flows and profiles.
- UK postcode/service-area and availability discovery; customer chooses a cleaner.
- Booking request, accept or decline, notifications, booking history.
- In-app payments and commission/payout integration with test-mode end-to-end coverage.
- Two-way reviews (display only).
- Basic messaging.
- Basic admin dashboard: approval/vetting queue, disputes and refunds.
- Minimum security, privacy, accessibility, operational observability and support tooling required for a responsible pilot.

## 6. Explicitly out of scope for v1
Live GPS tracking; automatic job allocation; platform-set or recommended cleaner prices; mandated uniforms, scripts or work methods; acceptance/ratings-based penalties; sophisticated recurring-booking engine; multi-city rollout; elaborate subscriptions, featured listings, business accounts and price optimization.

New scope must be a documented change, not quietly incorporated.

## 7. Non-negotiable marketplace principles
- Cleaners choose their own prices, availability and whether to accept a request.
- Cleaners may work elsewhere and may deal off-platform with customers.
- No hidden auto-assignment, minimum acceptance quotas or deactivation for simply declining work.
- Genuine substitution and cancellation rules need UK specialist review and operational rules, not just UI copy.
- The terms and *actual implementation* must match; a solicitor must review worker-status and intermediary arrangements.
- Protect customers and cleaners; the legal aim of avoiding employment control never overrides safeguarding.

## 8. UK compliance/security workstreams (require specialist confirmation)
- UK GDPR / Data Protection Act: lawful basis, privacy notices, data minimisation, retention, subject rights, processor contracts, international transfers and DPIA where appropriate.
- ICO registration/fee obligations: check applicability rather than assume.
- Cleaner onboarding: identity, right-to-work, DBS eligibility and what each check proves.
- Payments: Stripe Connect account model, VAT/tax treatment, HMRC platform reporting if applicable; verify whether refunds, split funds and payout timing are permitted under provider rules.
- Consumer protection, cancellations, terms, accessibility and incident response.
- Insurance and liability (public liability, damage/theft).
- Employment agency regulations and worker-status changes: specialist UK review.

No production launch until formal legal, payments, security and privacy go/no-go review.

## 9. Initial acceptance metrics
- Cleaner can apply and become searchable only after authorised approval.
- Customer can discover eligible cleaner by postcode and availability.
- Booking cannot be double-accepted for the same cleaner/timeslot.
- Cleaner can decline without account penalty.
- End-to-end test payment correctly records commission and payout status.
- Refund and dispute flows are auditable, authorized and idempotent.
- Admin cannot see sensitive records outside assigned role.
- All critical user journeys have automated tests and a documented manual QA script.
- Mobile and admin UIs work with accessible error and empty states.

## 10. Explicit open decisions
1. Launch city, operating hours, and target segment?
2. Service duration, fee rules, quote updates and travel charges?
3. Cancellation/no-show/refund policy consistent with commercial and worker-status model?
4. Individual or business Stripe accounts? Which party is merchant of record? When are funds captured/transferred?
5. What verification vendor/process is lawful and proportionate?
6. Who pays SMS, mapping, payments, cloud and store fees at launch?
7. Supported languages, currencies (GBP for launch), devices and browser versions?
8. How will the founders approve design, scope, acceptance and releases?

Do not invent answers to these questions. Build safe placeholders/configuration and document assumptions.
