# CleanCall — Decision and risk register

**Status:** Open items for founder and technical review. Do not treat suggested defaults as approved decisions.

| ID | Decision | Current direction | Approver / gate |
| --- | --- | --- | --- |
| D-001 | Launch city and primary customer | One UK city; exact location TBD | Founders / product |
| D-002 | MVP scope and timeline | Product brief; 3–4 months is concept estimate only | Founders / technical lead |
| D-003 | Stack | Expo + Next.js + NestJS + Postgres proposed | Technical lead via ADR |
| D-004 | Commission model | Configurable; exact rate TBD after market test | Founders / finance |
| D-005 | Stripe Connect settlement | Exact funds flow not chosen; no escrow assumptions | Payment specialist / founders |
| D-006 | Verification / DBS rules | Provider workflow and eligibility TBD | UK legal / operations |
| D-007 | Worker-status and agency rules | Intermediary model intended; legal review required | UK employment solicitor |
| D-008 | Cancellation, dispute, refund and consumer rights | Policy TBD | Founders / UK counsel |
| D-009 | Infrastructure funding and hosting region | Budget and vendors TBD | Founders |
| D-010 | App distribution / account ownership | Store entities, account owner and paid services TBD | Founders |
| D-011 | Privacy and retention | DPIA, UK GDPR implementation and notices pending | DPO / counsel |
| D-012 | Security and launch approval | Human-controlled production go/no-go | Technical lead / founders |

## Core risks
- Legal: real platform control can create worker-status/agency exposure despite favorable labels.
- Financial: incorrect Stripe Connect structure can cause platform loss, delayed settlement or compliance breaches.
- Trust: cleaner verification and vulnerable-customer safeguarding failures.
- Confidentiality: addresses, access instructions and private messages exposed through bad authorization.
- Supply/demand: insufficient cleaners in initial launch area.
- Scope: launch delay from adding advanced recurring bookings and multi-city functionality prematurely.

## Rule
Close decisions with dated ADRs, a responsible approver and evidence. Do not quietly substitute AI-generated assumptions for owner or specialist approval.

## UI-first delivery direction - 2 January 2027

Owner requested broad screen/navigation progress before backend wiring. Implemented in the existing UI draft for review; see [ADR 0002](adr/0002-ui-first-role-workspaces.md) and [screen inventory](PRODUCT_SCREENS.md). This does not close legal, provider, payment or production decisions above.
