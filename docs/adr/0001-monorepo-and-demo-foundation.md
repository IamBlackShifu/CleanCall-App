# ADR 0001 — Initial architecture and demo-only foundation

Date: 2026-12-28. Status: PROPOSED (implemented provisionally for review).

The source concept contemplates a cross-platform mobile app, web admin, Node/Python API and PostgreSQL. The launch geography, payment/merchant model, verification rules and business policies remain unapproved. We must not handle real user information in M1.

Decision: npm workspaces with Expo/React Native mobile, Next.js admin, NestJS API, TypeScript contracts, and PostgreSQL/Prisma migrations. This prioritises a coherent shared stack and a runnable demo without service subscriptions. Consider pnpm later, but changing package managers should be a deliberate ADR.

M1 API endpoints are /health and /v1/demo/cleaners, deliberately using fictional people. No login, payments, vetting, production admin privileges or live booking functionality exists. The proposed database schema is not yet wired to the API.

The API and interfaces should only run on developer machines or access-restricted test networks. Production deployment is prohibited until real authentication, legal and security controls are reviewed. Do not claim Stripe Connect is escrow.

A reviewed lockfile and verified CI must be produced before merging into main.
