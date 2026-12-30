# CleanCall — Local development (M1 preview)

This is a demo-only engineering baseline, NOT a bookable or payment-enabled service.

## Prerequisites
- Node.js 22.12+ and npm
- Optional: Docker for PostgreSQL
- Expo Go, Android emulator or iOS simulator

## Installation
1. Clone the repository and check out feature branch feat/m1-engineering-foundation.
2. Run: npm ci
3. Run: npm run build:contracts
4. Terminal A: npm run dev:api (http://localhost:4000/health).
5. Terminal B: npm run dev:admin (http://localhost:3000).
6. Terminal C: npm run dev:mobile (Expo QR code / simulator).

API example: http://localhost:4000/v1/demo/cleaners?postcode=E1. Data is always synthetic. Try SW1A 1AA or E1.

For a physical phone, set EXPO_PUBLIC_API_URL in apps/mobile/.env to http://YOUR_COMPUTER_LAN_IP:4000 and put phone and laptop on the same trusted Wi-Fi. For Android emulator use http://10.0.2.2:4000. Do not place secret values in EXPO_PUBLIC_ variables.

The admin server uses API_BASE_URL (defaults to http://localhost:4000); set it in apps/admin/.env.local if needed.

## Database (optional for M1)
- docker compose up -d postgres
- Set DATABASE_URL from root .env.example in your shell, then:
- npm run db:validate
- npm run db:generate
- npm run db:migrate

The migration is a future-identity scaffold only. The demo directory does NOT read from PostgreSQL yet.

## Quality checks
- npm run lint
- npm run typecheck
- npm test
- npm run test:http -w @cleancall/api
- npm run build
- npm run db:validate (requires DATABASE_URL)

Dependencies require network access the first time. CI is configured but must be checked in GitHub before declaring success. A lockfile is committed; CI uses npm ci.

## Known exclusions
No authentication, identity/right-to-work/DBS verification, booking, Stripe payments, refunds, admin authorisation or real customer data. Do not deploy an unprotected admin dashboard to the public internet.

## Demo API runtime configuration
The API binds to 127.0.0.1 by default. For physical phone or Android emulator testing, explicitly set HOST=0.0.0.0 in the API process on a trusted network. CORS is not authentication. Do not expose this demo publicly. NODE_ENV=production is rejected by the demo API; build validation does not require production API startup.

PORT must be an integer from 1 through 65535. ADMIN_ORIGIN must be an HTTP(S) origin without credentials, paths, queries or fragments. Configuration is validated before opening the listener. Set variables in the process environment; .env.example is a template, not automatically loaded by the API.

Demo search query contract: only the optional postcode parameter is accepted. Repeated/structured values, unknown parameter names and values over 32 characters return HTTP 400. See docs/API_VALIDATION.md.
Mobile search reliability tests run with npm test (or npm run test -w @cleancall/mobile). Searches time out after eight seconds and can be retried; see docs/MOBILE_SEARCH.md for device QA.
Optional synthetic database fixtures: follow docs/DATABASE_SEED.md. The seed requires a dedicated local schema and explicit opt-in; it does not connect the demo API to PostgreSQL.
