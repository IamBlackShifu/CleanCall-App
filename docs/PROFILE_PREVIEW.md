# Cleaner profile preview slice — 2026-12-29

Branch feat/admin-profile-details is based on reviewed develop at 1a2242f, after PRs #2 and #3 were merged. No open PRs existed at the start of this slice.

Each sample name in the dashboard directory is now a native expandable disclosure. It shows the existing service description, coverage and GBP hourly rate. Availability is explicitly not provided; identity/right-to-work/DBS evidence is explicitly absent. No additional data collection, editing, approval or booking capability is introduced.

The summary supports native keyboard activation and has a visible focus outline. Details are inline, so there is no modal focus trap. Search continues to filter the existing fixture list.

Validation: lint and admin typecheck passed. Initial production build failed because the isolated worktree did not have its own dependencies. npm ci --ignore-scripts --no-audit --no-fund, contracts build and the admin production build then passed. git diff --check passed. Browser interactions and screenshots remain pending.

Manual QA: open Overview or Cleaners, activate a sample name with mouse or Enter/Space, verify matching values and explicit demo warnings, collapse it, filter to another cleaner and clear the filter. Check horizontal table scrolling on a narrow viewport. No claim of verified status or live actions should appear.

Next: resolve any review/CI feedback, complete browser QA, then continue dependency advisory triage. M2 onboarding remains gated by foundation validation. Scheduled agent should inspect this PR and avoid reimplementing the disclosure.
