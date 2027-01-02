# CleanCall — UK cleaning marketplace

**Status: Engineering foundation and M2 interface previews (synthetic demo only).** This repository now includes source code for a mobile preview, operator dashboard, test-mode API, shared contracts and a proposed PostgreSQL schema. There is no functioning booking or payment product yet.

CleanCall aims to connect customers with independent UK cleaners. Cleaners choose their own prices, availability and which bookings to accept; customers select a cleaner. The product intends to act as an intermediary, subject to UK employment, consumer, tax, payment and privacy review.

## Architecture

| Path | Purpose |
| --- | --- |
| apps/mobile | Expo React Native app, welcome/account previews, discovery and session-only cleaner onboarding |
| apps/admin | Next.js operator dashboard, synthetic example profiles with expandable read-only details |
| apps/api | NestJS API, health endpoint and postcode-filtered demo profiles |
| packages/design | Shared cleaning icon paths, brand colours and reproducible launch assets |
| packages/contracts | Shared TypeScript demo contracts, postcode validation and tests |
| packages/database | PostgreSQL/Prisma profile schema and initial migration |
| docs | Scope, roadmap, architecture, implementation prompts, decisions and local setup |

The M1 API uses ONLY synthetic sample data; the database schema is not connected to the API. Neither the dashboard nor the mobile preview handles real user registration, vetting or payments. The mobile [welcome and account preview](docs/MOBILE_ACCOUNT_PREVIEW.md) uses fictional details only.

**Local setup:** [docs/LOCAL_DEVELOPMENT.md](docs/LOCAL_DEVELOPMENT.md)

## Quick start (Node.js 22+)

1. Run npm install, then npm run build:contracts.
2. Run npm run dev:api in terminal 1.
3. Run npm run dev:admin in terminal 2; visit http://localhost:3000.
4. Run npm run dev:mobile in terminal 3 for the Expo client. See docs for LAN and Android simulator configuration.
5. Run npm run lint, npm run typecheck and npm test.

Optional PostgreSQL: docker compose up -d postgres and follow the database steps in docs/LOCAL_DEVELOPMENT.md.

## Project governance

- [Product brief](docs/PRODUCT_BRIEF.md)
- [Technical blueprint](docs/TECHNICAL_BLUEPRINT.md)
- [Implementation roadmap](docs/IMPLEMENTATION_ROADMAP.md)
- [Decision log](docs/DECISION_LOG.md)
- [Master build prompt](docs/MASTER_BUILD_PROMPT.md)
- [Prompt factory](docs/PROMPT_FACTORY.md)
- [Agent instructions](AGENTS.md)

**Important:** The draft source concept is not a signed specification. UK legal approval, payments design, authentication, security review, and production release are later milestone gates. This repository is currently public: never commit credentials, real identity documents or partnership terms.

Visual direction: [Design guide](docs/VISUAL_DESIGN.md). Navy, teal and clean white surfaces support domestic and commercial cleaning previews.

Development workflow: feature branches -> owner-reviewed PRs into develop -> owner-reviewed release PR into main. See [Autonomous development](docs/AUTONOMOUS_DEVELOPMENT.md).

Demo clients validate response shapes before rendering; see [response validation](docs/RESPONSE_VALIDATION.md).

Current implementation, verification and next milestones: [Development status](docs/DEVELOPMENT_STATUS.md).

Cleaner onboarding UX rehearsal (session-only, fictional identity): [Onboarding preview](docs/ONBOARDING_PREVIEW.md).

Cleaning icons, native launch assets and visual QA: [Brand and launch screen](docs/BRAND_LAUNCH.md). Test screenshots live in [docs/screenshots](docs/screenshots).

Customer and cleaner journeys: [role separation](docs/ROLE_JOURNEYS.md). The 1 January design revision uses the owner's teal/sky/navy/white palette, Nunito 700 headings and a pin/drop/sparkle vector mark. Role separation is currently a demo navigation boundary; real server authorization remains pending.

UI-first product workspace expansion (2 January): [screen inventory, navigation and pending wiring](docs/PRODUCT_SCREENS.md). The mobile client now supports Expo web for device-free review. These screens use session-only fixtures; they do not implement real bookings, messaging, payments or verification.
