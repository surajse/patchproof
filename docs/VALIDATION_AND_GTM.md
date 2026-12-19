# Validation and go-to-market plan

## Phase 0 — problem discovery (week 1)

Interview 15–20 engineering managers, staff engineers and developers from teams that use TypeScript + GitHub Actions. Do not pitch in the first 10 minutes. Ask for the most recent production regression, how tests were reviewed, how they decide a test is meaningful, mutation-testing experience, current CI duration, and budget ownership. Request a real (sanitized) PR workflow walkthrough.

Record verbatim problem language and evidence. Do not turn “sounds interesting” into demand. Ask what they currently pay for, what they tried, and what they would stop paying for.

## Phase 1 — concierge validation (week 2)

Select 5 permissioned repositories and 20 representative PRs (include small/large diffs, test-only changes, bug fixes, refactors, and previously regressed code). Run StrykerJS manually with a fixed budget. Prepare a prototype report. Have each participant label findings as useful / noisy / unclear. Compare with their existing coverage and review process.

## Phase 2 — narrow prototype (week 3)

Build only:
- `patchproof analyze` — inspect diff and project test configuration.
- `patchproof verify` — run tests and bounded mutation analysis.
- `patchproof report` — emit JSON, Markdown and GitHub summary.
- optional `patchproof suggest` — propose candidate tests via BYOK model adapter.

Do not persist source code centrally. Run in disposable worktree/container. Require explicit opt-in for suggestion calls that send code to an external model provider.

## Evidence gates

Proceed to an installable beta only if:
- At least 12/20 interviewees identify test effectiveness as a material pain, with recent examples.
- At least 5 teams agree to a private pilot and 3 provide access to a representative repository.
- At least 70% of pilot reports are rated “useful” or “very useful” by the engineers who inspect them (small sample; directional only).
- Median incremental CI duration and cost fit a budget agreed with the pilot teams.
- At least 3 teams agree to pay a stated price or sign a paid pilot / credible purchase intent document.

These are proposed decision thresholds, not observed data.

## Kill / pivot gates

Stop or pivot if after 20 qualified interviews fewer than 5 teams show material pain; if mutation reports are consistently misunderstood; if most mutants are equivalent/un-actionable; if runtime is unacceptable; or if zero teams will pay after a successful pilot. A pivot might focus on a specific repository category, test-suite audit, or regression test gap report.

## Positioning

**Headline:** Your tests pass. Would they catch the bug?

**Subhead:** Add a transparent test-effectiveness report to TypeScript pull requests. Run in your CI, keep code in your environment, and see which selected mutations your tests detect.

Avoid “bug-free,” “guaranteed correctness,” “zero bugs,” and unsupported percent-improvement claims.

## Distribution sequence

1. Open-source CLI + Action and detailed examples.
2. Publish reproducible benchmark methodology and a public sample report (clearly label fixture repo).
3. Contribute improvements upstream where appropriate; don't spam projects with unsolicited PRs.
4. Write practical content on mutation testing and test quality; present at TypeScript / testing meetups.
5. Partner with boutique engineering consultancies who conduct reliability reviews.
6. Convert repeat users to team policies, shared history and audit/reporting SaaS.

## 90-day GTM milestones

| Period | Founder work | Evidence expected |
|---|---|---|
| Days 1–14 | 15–20 interviews, landing page, concierge reports | Problem frequency, buyer, current workaround |
| Days 15–30 | CLI prototype, 20 PR benchmark | Runtime, false positives, report usefulness |
| Days 31–45 | 3–5 private pilots | Repeat weekly usage, install friction |
| Days 46–60 | OSS beta, docs, examples, privacy review | Activation, repeat usage, issue quality |
| Days 61–75 | Paid hosted alpha | Price acceptance, conversion, support load |
| Days 76–90 | Improve retention and reliability | 4-week retention, gross margin and churn signals |

## Sales discovery questions

- Show me the last PR where your tests passed but a regression escaped.
- How do you currently know tests detect behavior rather than execute lines?
- Have you tried mutation testing? What blocked adoption?
- What is your CI budget and acceptable added runtime?
- Who approves a new GitHub Action and what permissions are allowed?
- What evidence would justify $99/month? What would make it a no?
