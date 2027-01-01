# Postcode API validation — 2026-12-29

Independent branch fix/postcode-query-validation from reviewed develop 1a2242f. PR #5 (admin profile details) remains independent and unmerged.

GET /v1/demo/cleaners accepts only the optional postcode query parameter. Omitted or blank postcode keeps the existing unfiltered demo listing. Repeated, structured, non-string, longer-than-32-character or malformed values return a consistent HTTP 400 validation message. Unknown parameter names also return 400 rather than silently falling back to all results. This is a demo syntax check, not a real postcode/address existence service.

The controller converts only InvalidPostcodeError to 400. Unexpected failures propagate to Nest's generic 500 response; internal diagnostics are not returned as validation messages.

Validation executed: npm test (14 passed); npm run test:http -w @cleancall/api (1 integration test passed, including injected internal failure and query edge cases); npm run lint (passed); npm run typecheck (all workspaces passed); API compilation passed within test:http; git diff --check passed. No UI or migration changes.

Next: review this slice separately from PR #5. Continue dependency advisory triage and remaining browser/device QA before declaring M1 complete. Scheduled agent should inspect this branch/PR before editing the same parser or controller. No merges or deployment performed.
