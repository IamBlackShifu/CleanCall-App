# CleanCall — Implementation roadmap

**Status:** Proposed development milestones, not a delivery promise. The concept suggests a 3–4 month MVP with a small team, subject to technical estimation and requirements approval.

## Execution rules
- Build in testable vertical slices; use small commits, feature branches and reviewable pull requests.
- Every feature has acceptance criteria, role-based security rules, unit/integration tests and clear UI states.
- No deployment, costs, migrations against live services or publication without explicit owner approval.
- Use mock adapters/test data while external providers and commercial decisions are pending.

## Milestone 0 — Discovery and approvals
Deliverables:
- Signed-off MVP requirements and explicit exclusions.
- Launch geography and customer segment.
- High fidelity user journeys / initial wireframes for customer, cleaner, admin.
- UK solicitor review scheduled for worker-status, agency, contract and substitution concerns.
- Payment funds-flow decision requested from payments specialist/Stripe documentation.
- Approved stack ADRs, initial cost model and operational funding owner.

**Gate:** document unresolved assumptions. Never make up shareholding, pricing policy or legal clearance.

## Milestone 1 — Repository and engineering foundation
Deliverables:
- Workspace with mobile, admin, API, shared contracts and database packages.
- TypeScript strict mode, style/lint/format tools, environment template, docker-compose Postgres.
- CI checks for lint, typecheck, tests and builds; example migrations/seed data.
- Health endpoint, local setup and test instructions; no actual payment credentials.
- Demo vertical slice proving mobile/admin/API connectivity.

**Done when:** a new developer can clone and start the stack locally with only documented free tooling, tests pass in CI, and no secrets are committed.

## Milestone 2 — Identity, profiles and verification scaffolding
Deliverables:
- Auth and secure role access, customer profile, cleaner application/profile with own rate and service areas.
- Availability management and admin vetting queue with mock verification adapter.
- Admin/role audit, authorization tests, sensible account recovery.
- Explicit onboarding statuses: pending, approved, rejected, needs-info.

**Done when:** unapproved cleaners never show in customer discovery; cleaners retain control of rate and availability.

## Milestone 3 — Search, availability and booking
Deliverables:
- UK postcode search and filtering with a stub/mock provider as fallback.
- Customer chooses a cleaner; booking request; accept or decline without penalties.
- Server-side booking state machine, conflict prevention, timezone correctness and notifications.
- Basic messages with access control and abuse reporting path.

**Done when:** two concurrent booking requests cannot silently double-book an accepted timeslot; tests cover declines and timeout behavior.

## Milestone 4 — Test payments and settlement
Deliverables:
- Approved Stripe Connect test integration and connected-account onboarding path.
- Price snapshot, configurable commission rate, ledger, refund and dispute status.
- Authenticated signed webhooks, idempotency, retries, reconciliation, sandbox simulation.
- Financial tests using GBP integer minor units; security review of payouts and refunds.

**Gate:** UK payments and merchant-account/funds-flow assessment signed off before any live transactions.

## Milestone 5 — Operator dashboard and reviews
Deliverables:
- Admin vetting, booking inspection, disputes, refund controls, filters and audit trail.
- Two-way reviews displayed without penalties/automatic ranking sanctions.
- Notifications, operational dashboards and report/export limits.

**Done when:** admin rights are audited and limited, all critical support tasks are rehearsed.

## Milestone 6 — Pilot readiness
Deliverables:
- Privacy/retention/access review, DPIA decision, threat model, penetration-test remediation plan.
- Security checks, backup/restore drill, disaster recovery and runbooks.
- Accessibility/performance/usability testing across target devices.
- End-to-end QA and sign-off checklist, store packaging, single-city rollout plan.
- Customer support and incident/dispute escalation ownership.

**Gate:** explicit owner approval to deploy, plus legal/payment/privacy readiness.

## Later (not MVP)
Recurring subscriptions/scheduling, featured profiles, B2B enhancements, multi-city rollout, analytics optimization, advanced matching. Do not sneak these into initial estimates.

## Backlog priority convention
P0: security/compliance blockers, payment correctness, data loss.
P1: core onboarding/discovery/booking.
P2: usability, operational quality, performance.
P3: experimental monetization and growth features.

## PR completion checklist
- [ ] Requirements and acceptance criteria linked
- [ ] Small, readable implementation with comments only where needed
- [ ] Unit/integration/UX checks added where applicable
- [ ] Lint, typecheck, tests and build pass; failures explained
- [ ] Security and privacy implications documented
- [ ] Architecture/API/schema docs updated
- [ ] Screenshots/demo and instructions included for UI changes
- [ ] No credentials, personal data or proprietary partnership terms committed
