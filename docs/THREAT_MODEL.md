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
