# Admin preview QA — 2026-12-28

Dashboard skeleton runs at http://127.0.0.1:3001 during this session (port 3000 was already occupied). Synthetic API runs on port 4000. These are local previews, not hosted deployments.

Implemented: sidebar navigation, branded overview, demo metrics, searchable sample directory, API error state and future-feature placeholders. Added keyboard skip link, visible focus, live result count and clear-filter control. Authentication, real bookings, verification and payments remain unimplemented.

Evidence: HTTP GET returned 200; Edge desktop screenshot captured at 1440x1100 and initial desktop rendering inspected. Final lint, admin typecheck and whitespace check passed. No automated browser interaction test or mobile viewport inspection performed. Screenshot: screenshots/admin-desktop.png.

Manual review: open localhost:3001; filter by E1 then clear; enter an unmatched term; use Tab to reach the skip link; inspect future-feature navigation and resize to phone width. Do not claim these interactions have been tested automatically.
