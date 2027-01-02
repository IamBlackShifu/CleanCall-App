# Privacy and DPIA implementation checklist

Synthetic-only development checkpoint, 30 December 2026. This checklist is not legal approval or a completed DPIA.

- [x] Onboarding rehearsal avoids names, contact details, full postcodes, addresses, evidence and banking fields.
- [x] Onboarding component sends no data and persists nothing; changing tabs/reloading clears the example.
- [x] Seed uses fictional identities and reserved .invalid email domains.
- [ ] Determine controller/processor responsibilities and lawful purposes before real registration.
- [ ] Obtain specialist DPIA screening and a DPIA where required before high-risk processing.
- [ ] Approve privacy notices, retention/deletion/access processes and age/eligibility policy.
- [ ] Select identity/vetting providers; assess processor contracts, hosting and transfers.
- [ ] Implement least-privilege access, audited evidence access and minimised booking-location disclosure.
- [ ] Review analytics/crash logging so credentials, evidence, addresses and entry instructions are excluded.
- [ ] Verify account deletion/export, backup retention and incident response before pilot.

Owner and relevant privacy/legal reviewers must review real-data implementation before integration.

## UI-first workspaces - 2 January 2027

- New profiles, request dates, messages and cases are fictional fixtures. Shortlists, preferences and simulated responses are not stored or transmitted.
- New chat/support use fixed replies/topics. No address, payment or identity-document collection is added. The sample discovery filter accepts text locally; no analytics/logging is added.
- Real profile editing, addresses, messages, evidence and support submissions remain blocked on identity/permissions, purpose/retention decisions and reviewed notices.
- Browser screenshots are labelled product-web; there is no native-device evidence for this revision.
