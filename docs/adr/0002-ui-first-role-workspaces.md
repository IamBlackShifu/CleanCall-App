# ADR 0002: UI-first role workspaces with isolated fixtures

Date: 2 January 2027. Status: implemented in draft PR #14; owner review pending.

## Context and decision

The owner requested broad UI/navigation progress before backend wiring and has no connected device. Continue the existing UI draft, introduce separate role-aware tab/stack workspaces and render the same mobile components through Expo web. Keep shared visual tokens and labelled controls. Use explicit offline fixtures for new screens and retain API discovery as a separate reachable preview.

## Consequences

Review can proceed without device/network dependencies. Customer requests, cleaner responses and admin simulations are independent, ephemeral examples; none grants permissions or changes real records. Payment/evidence/legal gates stay unavailable instead of accepting sensitive input. Back/tab/role behavior has pure tests and browser walkthroughs; deep links/browser history and native QA are pending. The next integration step is server identity/ownership, not direct persistence of these UI state objects.

No database migration or provider choice is made. See PRODUCT_SCREENS.md for the route inventory and wiring backlog.
