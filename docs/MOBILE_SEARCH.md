# Mobile search reliability — 2026-12-29

Branch fix/mobile-search-lifecycle is independent of PRs #5 and #6 and starts from reviewed develop 1a2242f.

Mobile discovery now cancels superseded requests and prevents stale successes or failures from updating the screen. An eight-second deadline releases the loading state even if the transport ignores abort. Unmount cancels pending work without publishing late state. Starting a search clears previous results so they are not mistaken for matches to the new query. Existing retry control is retained.

Four pure request-lifecycle tests cover out-of-order results, unmount cancellation/late rejection, timeout/retry and current network failure. They run through the workspace npm test command. No new dependencies, API changes, authentication, booking or real data.

Validation executed: npm test (17 passed: 7 API, 4 mobile lifecycle, 6 contracts); npm run lint passed; npm run typecheck passed across all workspaces; git diff --check passed. Device/emulator execution and native builds were not run.

Manual device QA: search two different areas rapidly using keyboard submit, confirm only the latest result appears; simulate a stalled connection and retry after the timeout; leave/unmount the screen during a request. Visual layout is unchanged, but loading now clears stale cards; device screenshots remain outstanding.

Handoff: inspect this PR and existing #5/#6 before starting overlapping work. Outstanding foundation tasks include dependency advisory remediation, browser/device QA and review gates; do not claim M2 is complete or merge automatically.
