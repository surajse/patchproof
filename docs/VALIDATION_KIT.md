# PatchProof Customer Validation Kit

Purpose: Support `PP-001` through `PP-005` (Phase 0 discovery).
Status: **Template ready. Zero interviews conducted.** Do not fabricate quotes, repos, or metrics.

## 1. Outreach Drafts

### A. Short DM / Email (Warm or Cold Engineering Lead)

> Subject: Quick question on TypeScript PR test regressions
>
> Hi [Name],
>
> I'm researching how TypeScript teams verify that PR tests actually catch real bugs—not just pass CI or hit line coverage.
>
> I'm not selling anything today. Would you be open to a 20-minute chat about the last time a regression slipped past passing tests on your team?
>
> Happy to share a summary of anonymized findings afterward if useful.
>
> Best,
> [Founder Name]

### B. Follow-up / Pilot Invite (After Material Pain Is Confirmed)

> Hi [Name],
>
> Thanks for walking through your PR workflow. You mentioned [specific pain they shared].
>
> I'm running a small concierge pilot where I run bounded StrykerJS mutation analysis on 3–5 representative TypeScript PRs and send back a concise report showing which mutations your tests caught, missed, or skipped—with zero code leaving your environment if you prefer to run it locally.
>
> Would you be open to testing this on one repo next week and rating whether the report is actually useful?

## 2. 20-Minute Interview Script

Do **not** pitch in the first 10 minutes.

1. **Context (2 min):** Team size, TypeScript stack, test runner (Vitest / Jest / Node), CI provider.
2. **Recent failure (5 min):** "Tell me about the last PR where tests passed, CI was green, and a bug still reached production or staging."
3. **Current check (4 min):** "How do you currently decide whether a new or AI-generated test is actually meaningful?"
4. **Mutation testing experience (3 min):** "Have you tried mutation testing (e.g., StrykerJS)? If yes, what blocked ongoing adoption?"
5. **CI budget & permissions (3 min):** "How much extra CI runtime is acceptable on a PR? Who approves adding a new GitHub Action?"
6. **Budget & ownership (3 min):** "What quality/testing tools do you currently pay for? What would justify paying \$99–\$299/month for a team dashboard/policy layer—and what would make it an immediate no?"

## 3. Pilot Evaluation Criteria

Rate each concierge/pilot PR report using these criteria:

- **Usefulness:** `Very useful` / `Useful` / `Noisy` / `Unclear`
- **Actionability:** Did the report lead to a concrete test improvement or bug catch? (`Yes` / `No`)
- **Runtime:** Incremental CI duration vs. team's stated budget (`Acceptable` / `Too slow`)
- **False-positive / equivalent-mutant rate:** Were surviving mutants mostly real gaps or noise?
- **Willingness to pay:** `Committed paid pilot` / `Signed LOI` / `Free only` / `No interest`

## 4. Anonymized Evidence Log Template

Record real interviews in `docs/RESEARCH_LOG.md` using this table:

| ID | Date | Role / Company Type | Test Stack | Recent Escaped Bug? | Tried Mutation Testing? | Acceptable CI Overhead | Willingness to Pay | Next Step |
|---|---|---|---|---|---|---|---|---|
| `INT-001` | _YYYY-MM-DD_ | _e.g., Staff Eng, B2B SaaS (25 devs)_ | _TS + Vitest + GHA_ | _Yes/No + summary_ | _Yes/No + blocker_ | _e.g., +2 min max_ | _Quote/signal_ | _Pilot / Decline_ |
