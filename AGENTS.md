# Agent operating policy — CleanCall

This file applies to repository coding agents and automation. The owner has authorized creation of the initial planning documents. Subsequent code work should normally be proposed in a feature branch and a draft PR.

## Read first
README.md and the documents under docs/. Use the actual repository state as truth. Do not claim a feature exists just because it appears in a roadmap.

## Delivery
- Prefer small vertical slices, unit/integration tests, documentation and intentional Git commit messages.
- Capture screenshots during UI testing and store them in docs/screenshots. Name them by feature, platform and state; distinguish design previews from actual native launch evidence. Never include private notifications, credentials or real customer data.
- Branches: feat/*, fix/*, docs/*, chore/*.
- Never overwrite unrelated files, force-push, auto-merge, deploy, spend money or publish without explicit authorization.
- For changes affecting real payments, personal data, vetting, production infrastructure or legal terms: document the risk and secure owner/relevant specialist review.
- State all tests **actually executed**, with their outcomes. Do not fabricate build logs.
- If data, approvals or third-party access are missing, build an isolated mock where safe and note the blocker.

## UK marketplace requirements
- Cleaner chooses prices, availability, work practices and booking acceptance; customer chooses the cleaner.
- No algorithmic job allocation, no acceptance quotas, no ratings-driven bans or mandatory uniforms/scripts.
- Cleaner/client contracting model is an objective, **not a legal status guarantee**. Escalate worker/agency status, substitution, consumer protection and insurance decisions for legal review.
- Required vetting and right-to-work/DBS status must not be represented as complete without evidence.
- Do not describe Stripe Connect as automatic escrow; use approved payment flows.

## Security / privacy
- Enforce authorization on the server, not just UI.
- No secrets, tokens, banking data, identity documents, real client addresses or founder financial terms in Git.
- Minimize and protect booking locations/access instructions. Require identity/permission checks for admin workflows.
- Use test credentials and synthetic fixtures. Verify webhook signatures and ensure idempotency when payments are eventually introduced.
- Keep a threat model, ADRs and a UK GDPR/DPIA checklist as implementation evolves.

## Pull request template
1. Summary and user-visible behavior.
2. Acceptance criteria addressed.
3. Changed files/modules and migration impact.
4. Tests executed and results.
5. Security, privacy, financial and compliance implications.
6. Unresolved decisions; manual QA steps.
7. Screenshots/video where UI changed.

## Primary user journey
Customer searches postcode -> chooses cleaner -> requests booking -> cleaner accepts/declines voluntarily -> customer pays using approved payment flow -> work is delivered -> parties confirm/review or dispute -> platform records commission and provider payouts. Never skip the approval and payments safety gates.

Keep README and project docs in sync when decisions are finalized.

## Autonomous feature delivery
Owner reviews every feature before integration. Follow docs/AUTONOMOUS_DEVELOPMENT.md. Feature PRs target develop; release PRs promote develop to main. Agents must never merge or push directly to either integration branch. Autonomous runs require a configured schedule and execution budget; the earlier five-hour development approval is not an unlimited recurring budget.
