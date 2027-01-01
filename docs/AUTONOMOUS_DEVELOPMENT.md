# Autonomous development workflow

Owner direction, 2026-12-28: the agent develops features proactively; the owner reviews every feature before merging. `develop` integrates approved features. `main` is the stable release branch.

## Branch and review rules

- Start each independent feature from the latest reviewed `develop` in an isolated worktree. Use feat/*, fix/*, docs/* or chore/*.
- One reviewable feature per draft PR targeting `develop`. Include acceptance criteria, tests actually executed, risk notes and UI screenshots when available.
- Never merge, enable auto-merge, push directly to develop/main, or bypass checks. Only the owner authorizes and performs integration.
- Promotion from develop to main is a separate owner-reviewed release PR. Merging does not authorize deployment.
- Inspect open PRs and work in progress first. Address review feedback before choosing new work. Avoid duplicate or overlapping implementations.
- If a feature depends on an unmerged PR, wait on that dependency or choose independent work. Do not treat unreviewed work as approved.
- Use the roadmap in order; finish foundation validation before M2. Continue safe isolated mock work when provider decisions are missing.
- Never overwrite a dirty workspace. Use a separate worktree or report the blocker.

## Reusable agent task

Read AGENTS.md, README.md, docs/IMPLEMENTATION_ROADMAP.md, docs/DEVELOPMENT_STATUS.md and docs/VISUAL_DESIGN.md. Inspect actual repository state, review feedback and open PRs. Select one highest-priority unblocked feature, implement it on its own branch from develop, run relevant tests and builds, and update docs. Prepare a draft PR into develop with a concrete review checklist and exact validation results. Stop that feature at review; do not merge. Report branch, commit, PR, demonstrated behaviour and blockers. Preserve cleaner choice, synthetic-only data and all legal/payment/privacy approval gates. Do not deploy, spend money or modify real customer data. Do not start overlapping agent runs. Each run must have a configured duration/usage limit; do not interpret the earlier five-hour session approval as unlimited future runtime.

## Repository enforcement to configure

Protect develop and main against direct pushes and deletion; require PR review and passing CI, dismiss stale approvals and disallow force pushes. Keep the agent identity unable to bypass these rules. The owner remains the reviewer. These are requested settings, not a claim that remote protections are configured.

## Setup status

Daily development is configured for 06:00 Africa/Harare, with a one-hour instruction budget. A one-off cloud readiness check passed clone/install/baseline tests. Authenticated shell push remains unproven; use the available GitHub connector where appropriate. Branch protections and an independent review identity remain outstanding. See DEVELOPMENT_STATUS.md for the current handoff.

The owner's 30 December 2026 instruction authorizes merging the existing feature backlog into develop after verification. This exception does not authorize future autonomous merges, releases to main or deployment.

Live schedule check on 1 January 2027: the 06:00 Africa/Harare task is paused. Its latest run is recorded completed but exposes no readable result and requires user action. Do not assume tomorrow will run until the task is resumed and its action requirement resolved. The agent did not change its enabled state.
