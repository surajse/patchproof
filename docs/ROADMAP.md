# Roadmap

## Phase 0 — validate (PP-001 to PP-005)
- PP-001: 5 initial buyer interviews.
- PP-002: Expand to 15–20 qualified interviews.
- PP-003: Collect 5 permissioned TypeScript repositories / 20 representative PRs.
- PP-004: Run concierge mutation analysis and capture runtime/report usefulness.
- PP-005: Decide go / pivot / kill and update decision log.

## Phase 1 — CLI foundation (PP-010 to PP-019)
- PP-010: Create TypeScript workspace and toolchain.
- PP-011: Add report schema v1 and fixtures.
- PP-012: Implement `doctor` and config validation.
- PP-013: Git base/head diff and scope resolver.
- PP-014: Baseline test runner and stable exit codes.
- PP-015: StrykerJS adapter and result normalization.
- PP-016: Console/Markdown/JSON reporters.
- PP-017: Security/path isolation tests.
- PP-018: Benchmark 20 PRs.
- PP-019: Private CLI beta.

## Phase 2 — GitHub Action (PP-020 to PP-029)
- PP-020: Action packaging.
- PP-021: Minimal workflow permissions and fork-safety.
- PP-022: PR summary and artifact upload.
- PP-023: Fixture repo E2E matrix.
- PP-024: Documentation and install path.
- PP-025: OSS beta and issue triage.

## Phase 3 — AI suggestions (conditional, PP-030 to PP-039)
- PP-030: BYOK provider adapter.
- PP-031: Minimal context builder and prompt versioning.
- PP-032: Zod output validation and allowed-path patcher.
- PP-033: Disposable worktree verification.
- PP-034: Prompt-injection and malformed-output tests.

## Phase 4 — hosted SaaS (conditional, PP-040 to PP-059)
- PP-040: Paid demand validation.
- PP-041: Supabase schema and RLS tests.
- PP-042: Metadata ingestion API.
- PP-043: Workspace dashboard and policy UI.
- PP-044: Usage limits and entitlement ledger.
- PP-045: Dodo sandbox billing adapter and webhook inbox.
- PP-046: Hostinger/alternative deployment and recovery runbook.
- PP-047: Security/privacy/legal review.

## Phase 5 — scale (conditional)
Add other languages/CI providers, SSO, audit, private deployment, scheduled deeper runs and analytics only when customer requests and retention evidence justify it.
