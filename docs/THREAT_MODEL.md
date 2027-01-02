# Development threat model

Scope: synthetic demo foundation and local mobile onboarding rehearsal, 30 December 2026. This is a preliminary engineering record, not a completed production security assessment.

| Boundary / threat | Present control | Remaining gate |
| --- | --- | --- |
| Demo mistaken for verified marketplace | Fictional identities, visible demo notices, pending-only rehearsal, no submit API | Approved disclosure and verification policy |
| Malformed API data rendered in clients | Shared runtime decoder, strict query parser, safe error mapping | Authenticated endpoint validation and abuse limits |
| Stale asynchronous search overwrites results | Abort, generation checks and timeout tested | Broader device/network QA |
| Preview values leak as personal data | No identity/contact/address fields, no storage/network/logging in onboarding component, state clears on unmount | Review analytics, crash reports and production retention before collection |
| Client state trusted as approval or role | Preview never creates approval or changes discovery | Server-verified identity, ownership/role checks and audited admin actions |
| Seed touches unintended data | Explicit opt-in, loopback-only dedicated demo schema, create-only transactional seed | Production migration policy and separate credentials |

No payment or production identity boundary exists yet. Add authentication/session threats, evidence access, account recovery, audit integrity and booking-location minimisation when those modules are implemented. Historical dependency advisories remain unresolved until compatible fixes are verified.

## Role-specific demo UI - 1 January 2027

Customer and cleaner navigation are isolated and cleaner screens do not mount discovery. This is not an authorization control: role choice remains client-controlled and the synthetic API remains callable. Before real data, require authenticated server role/ownership checks independent of the chosen screen. Nunito is bundled/self-hosted, with no runtime Google Fonts requests.

## UI-first workspaces - 2 January 2027

New screens use fixed fictional records and session state. Role navigation allowlists are presentation only, not access control. Request acknowledgements, cleaner responses and operator notes do not cross into the API, payments or discovery. Fixed chat replies and support topics avoid collecting sensitive free text; evidence, card and bank inputs are unavailable. The existing demo API search remains separately reachable. Before wiring: authenticate and authorize each resource/action, prevent request replay/double booking, minimise locations, protect messages/evidence, and make operator audit durable and attributable. Local simulation activity is explicitly not a security audit log.
