# CleanCall

**CleanCall** is a planned UK cleaning-services marketplace connecting households and business customers with independent cleaners.

> **Status:** Discovery / product-definition stage. The repository contains planning and AI-development instructions, **not yet a functioning application**. Nothing here should be treated as a statement that compliance checks or payments are already implemented.

## Product vision

Customers find independent cleaners by UK postcode and availability, review profiles and independently set rates, request bookings, pay securely, and review completed work. Cleaners manage their own rates, coverage, availability, requests, and payouts. Operators handle vetting, disputes and refunds from a restricted web dashboard.

The platform is an intermediary. It must not auto-allocate cleaners, set cleaner prices, penalise declined jobs, or dictate work methods. Business and legal details must be reviewed with qualified UK advisers before launch.

## Source of truth

The initial requirements are derived from the *UK Cleaning Marketplace — Concept Overview* provided by the project sponsors in December 2026. The concept is a **draft**, not a signed-off specification.

| File | Use |
| --- | --- |
| [docs/PRODUCT_BRIEF.md](docs/PRODUCT_BRIEF.md) | Vision, people, journeys, MVP boundaries and assumptions |
| [docs/TECHNICAL_BLUEPRINT.md](docs/TECHNICAL_BLUEPRINT.md) | Proposed architecture, data model, security and integrations |
| [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md) | Phased development plan and definition of done |
| [docs/PROMPT_FACTORY.md](docs/PROMPT_FACTORY.md) | Meta-prompt to generate/refine a detailed execution prompt |
| [docs/MASTER_BUILD_PROMPT.md](docs/MASTER_BUILD_PROMPT.md) | Ready-to-use implementation instructions for a coding agent |
| [AGENTS.md](AGENTS.md) | Standing guardrails for all AI agents/contributors |

## Suggested stack (decision pending ADR)

- **Apps:** Expo + React Native + TypeScript (customer and cleaner experiences)
- **Admin:** Next.js + TypeScript
- **API:** NestJS + TypeScript
- **Data:** PostgreSQL + Prisma
- **Payments:** Stripe Connect, subject to UK payments/merchant-of-record analysis
- **Messaging/geo:** pluggable SMS/email and UK postcode/geocoding providers

Prefer clear boundaries and a modular monolith over speculative microservices.

## Delivery principles

1. Agree the launch city/segment and sign off an MVP scope.
2. Keep work on feature branches and review PRs before merging.
3. Build vertical slices with tests, documentation, and repeatable local setup.
4. Never commit credentials, live customer data, ID documents or commercial partnership terms.
5. Use sandbox/test credentials until legal, privacy, payment and security readiness reviews are complete.

## Start here

Give an AI coding agent [docs/MASTER_BUILD_PROMPT.md](docs/MASTER_BUILD_PROMPT.md) together with this repository. To generate a new task-specific agent prompt first, use [docs/PROMPT_FACTORY.md](docs/PROMPT_FACTORY.md).

**Repository:** https://github.com/IamBlackShifu/CleanCall-App
