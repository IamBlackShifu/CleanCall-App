# CleanCall — Technical blueprint (proposed)

**Status:** Draft architectural recommendation. Confirm via ADR before writing significant implementation code.

## Design approach
Start with a modular TypeScript monorepo rather than premature microservices. The concept permits Flutter/React Native and Node/Python; the proposed TypeScript stack maximises shared contracts and developer velocity.

### Proposed components
- **apps/mobile**: React Native via Expo, TypeScript. Customer and cleaner role-aware experiences in a single codebase.
- **apps/admin**: Next.js TypeScript protected web dashboard, with server-enforced permissions.
- **apps/api**: NestJS TypeScript HTTP API (documented OpenAPI), organized into domain modules.
- **packages/contracts**: shared runtime validation/types (Zod and generated/openapi types where appropriate).
- **packages/config**: typed configuration and environment validation.
- **packages/ui** (optional later): shared design tokens, not RN/web components by default.
- **infra**: local Docker Compose Postgres, deployment templates and secret references.
- **docs**: requirements, ADRs, API contracts, runbooks and QA test matrices.

### Core infrastructure
- PostgreSQL + Prisma, schema migrations under source control.
- Payment integration via Stripe Connect test mode first; verify UK availability and account structure.
- Notification adapters for email and SMS (e.g., Twilio), avoid provider coupling.
- UK postcode validation and distance lookup via an approved map/postcode adapter; store precision only where needed.
- Object storage only if uploads are justified; no real identity documents in development environments.
- Redis/queue only when a demonstrated background-job or rate-limiting use case requires it.
- Centralized structured logs, error tracking and health checks; never log secret keys, tokens or full access instructions.

### API boundaries
Modules: auth, identities-and-vetting, cleaner-profiles, availability, geosearch, bookings, conversations, payments-and-ledger, reviews, disputes, admin-audit and notifications.

Each module owns domain rules. Enforce authorization, validation, idempotency and state transitions on the server even if UI disables invalid actions. Avoid exposing the database directly to mobile apps.

### Core entities (conceptual)
- User, AuthIdentity, Role/Permission, CustomerProfile, CleanerProfile.
- ServiceArea, AvailabilitySlot, Address (minimized and access-controlled).
- VettingCase and CheckStatus (references to trusted evidence provider, limited retention).
- Booking, BookingStatusHistory, PriceSnapshot, Cancellation/Dispute.
- PaymentIntent, PaymentEvent, CommissionRule, LedgerEntry, Transfer/PayoutRecord, Refund.
- MessageThread and Message (retention policy), Review, NotificationDelivery, AdminAuditEvent.

Financial records require immutable event histories or append-only ledger entries; do not calculate historic earnings from editable profile rates.

### Booking state machine (proposed)
DRAFT -> REQUESTED -> ACCEPTED -> PAYMENT_PENDING -> CONFIRMED -> IN_PROGRESS -> COMPLETION_PENDING -> COMPLETED -> SETTLED.

Alternative paths: REQUESTED -> DECLINED or EXPIRED; ACCEPTED -> CANCELLED; PAYMENT_PENDING -> PAYMENT_FAILED; confirmed or later -> DISPUTED -> RESOLVED. Do not treat this as final until business policy, cancellation and Stripe flows are approved.

Use transactions and appropriate locking/unique constraints to prevent overlapping accepted bookings. Store UTC timestamps and render in the correct UK timezone (including DST). Use explicit quote/currency minor units; GBP pence, never floating point monetary arithmetic.

### Payments — mandatory rules
- Stripe Connect must be configured for the actual platform and connected accounts. Never suggest the platform legally holds client money in escrow without specialist validation.
- Prefer provider-hosted onboarding for KYC/financial data.
- Verify all webhook signatures; deduplicate webhooks and assign durable event IDs.
- Handle payment retries, asynchronous outcomes, transfer reversals, failed payouts, refunds and chargebacks.
- Use idempotency keys on financial side effects. Never trust client-supplied commission amounts or payout destinations.
- Provide reconciliation and audit trails before pilot launch.
- Ensure test-mode flow and simulator/fake provider so core development does not require paid accounts.

### Privacy and trust
- Minimize precise addresses and entry instructions; expose details only to the authorised cleaner for a confirmed booking, with expiry/retention controls.
- Encrypt in transit and at rest; never store payment cards directly.
- Strong authentication, password reset/MFA where relevant, rate limits, anti-enumeration, signed URLs for approved uploads and role-based authorization.
- Treat admin, customer and cleaner roles distinctly. Protect high-impact actions with audit records.
- Do not put names, ID scans, personal access instructions, production customer data or live secrets in Git.
- Data retention, cross-border transfers, deletion requests, UK GDPR DPIA and production incident process require sign-off.

### Testing plan
1. Unit: price/commission, booking transitions, availability overlap, jurisdiction/timezone edge cases.
2. Integration: Postgres constraints, authorization, payment webhook replay, refund idempotency.
3. API contract tests with deterministic fixtures; no live third-party services required.
4. Mobile and admin end-to-end smoke tests for signup, search, booking, payment simulation, reviews, dispute.
5. CI: lint, typecheck, unit/integration tests, build, secret/dependency scanning.
6. Manual QA: accessibility, keyboard navigation, mobile network disruptions, offline states, timezone switches and invalid postcodes.

### Environment strategy
local -> preview/staging -> production. Use separate third-party accounts/keys and databases. Secure CI with minimum permissions. Publish staging release only after green checks; production must have an explicit human approval gate.

### Performance and reliability baseline
- Pagination and indexed postcode/availability queries.
- Stable transactions with concurrency-safe writes.
- Clear user-facing error/empty/loading states.
- Health endpoints, structured logging, alerts and database backup/restore test.
- Instrument search-to-book, payment failure and refund metrics without collecting unnecessary personal data.

### Technical decisions requiring ADRs
ADR-001 monorepo tooling (pnpm + Turborepo vs alternatives).
ADR-002 mobile solution and authentication provider.
ADR-003 postcode/location strategy and data sensitivity.
ADR-004 Stripe Connect funds flow and platform/account model (requires external review).
ADR-005 deployment geography, hosting costs, tenancy and backups.
ADR-006 chat implementation and abuse/reporting controls.

This is an initial recommendation, not a claim that code exists.
