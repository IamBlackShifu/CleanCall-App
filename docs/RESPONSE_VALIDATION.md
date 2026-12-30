# Demo response validation — 2026-12-29

Branch fix/demo-response-validation starts at reviewed develop 1a2242f. PRs #5, #6 and #7 remain separate review work.

Both dashboard and mobile now decode demo search JSON before rendering. The shared parser requires demo markers, matching integer result counts, unique nonempty IDs, nonempty name/description, arrays of nonempty coverage labels, and nonnegative safe integer rates in pence. It copies only public fields and rejects the entire malformed response rather than showing a partially trustworthy list. Empty result sets remain valid. This is response-shape validation, not evidence of real verification or authority to access records.

Dashboard failure copy now covers invalid responses as well as an offline API. No new collection, authentication, payments or migrations. No new dependencies.

Executed: npm test (18 passed: 7 API, 11 contracts), npm run lint, all workspace typechecks, production build (contracts/API/admin), git diff --check all passed. Native builds and manual device/browser error-state QA were not executed.

Manual QA: return null JSON, a malformed serviceAreas value, fractional rate, duplicate IDs or demoOnly=false from an isolated mock response; both clients should show their error state instead of rendering profiles. Valid and empty responses should work unchanged. No layout change; screenshots not captured.

Integration note: PR #7 also changes the mobile fetch block. Whichever merges second must retain BOTH latest-request cancellation/timeouts and parseCleanerSearchResponse before accepting data. Re-run its lifecycle tests and these response tests after integration; no automated merge or conflict resolution was performed here.

Next: review pending slices, resolve integration conflicts deliberately, then dependency advisory triage and remaining foundation/device QA. No M2 or production readiness claim.
