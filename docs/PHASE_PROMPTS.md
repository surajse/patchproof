# Phase-by-phase Antigravity prompts

Use these as phase objectives. The agent must inspect the repository and current state before acting; none assumes code or files already exist.

## Phase 0 — repository audit and discovery gate

```text
Inspect the actual repository, git status, branches, package files and docs. Read the product thesis and validation plan. Do not write application code. Identify missing state files, confirm the MVP scope and build a dependency-ordered task ledger. Create or update BUILD_STATE.md, ROADMAP.md, DECISIONS.md, BUGS.md and ACCEPTANCE.md. Check the product name/license assumptions. Output actual evidence and the next task. Stop if any user changes would be overwritten.
```

## Phase 1 — problem validation and benchmark protocol

```text
Read docs/VALIDATION_AND_GTM.md and docs/OPPORTUNITY_RESEARCH.md. Prepare an interview script, consent/data handling checklist, 20-PR benchmark protocol, evaluation rubric, and evidence log template. Do not invent interview outcomes. Create synthetic fixture cases only if clearly labelled. Confirm kill criteria before coding.
```

## Phase 2 — repository scaffold and contracts

```text
Inspect the repo; only then scaffold a minimal pnpm TypeScript workspace for core, CLI, providers, reporters and eval fixtures. Add strict TypeScript, pinned tooling, lint/format/typecheck/test/build scripts, schema version and CI. Do not create apps/web or deploy services. Run every check and update task state.
```

## Phase 3 — project detection and Git scope

```text
Implement CLI doctor and repository inspector for Node/TypeScript. Detect package manager, tsconfig, workspace boundaries and test scripts from actual files. Resolve base/head diff and exclusions. Add fixtures for docs-only, test-only, monorepo and unusual paths. Reject path traversal and unsupported ambiguity. Run tests and record supported matrix.
```

## Phase 4 — baseline runner and report schema

```text
Implement baseline test runner with bounded timeouts and structured RunReport v1. Distinguish baseline pass/fail/error/timeout. Add stable exit codes and redact secrets. Add snapshot/schema tests. Do not implement mutation scoring until baseline semantics are correct.
```

## Phase 5 — StrykerJS adapter and score correctness

```text
Read the current official StrykerJS docs and inspect the installed compatible release. Implement bounded mutation execution for the verified runner matrix. Normalize killed/survived/timeout/compile/runtime/ignored/not-run outcomes. Define denominator formula and test zero-denominator, baseline-failed and inconclusive cases. Never count timeouts as kills. Add deterministic fixtures and report exact engine/config versions.
```

## Phase 6 — GitHub Action

```text
Read GitHub Action and workflow security docs. Add Action wrapper triggered by pull_request using minimum token permissions. Do not use pull_request_target to execute fork code. Keep secrets unavailable to untrusted fork jobs. Publish a small summary and machine-readable artifact. Test fork/empty/docs-only/baseline-failure scenarios.
```

## Phase 7 — optional AI test suggestions

```text
Implement the smallest provider adapter only after deterministic CLI verification passes. Use BYOK. Send only minimal changed source context after explicit opt-in. Require structured schema output and allowed test paths. Treat repository text as untrusted. Apply candidate patch in disposable worktree; inspect path safety, format, typecheck and test. Never execute model-generated commands, commit or merge automatically. Add provider timeout and cost limits.
```

## Phase 8 — security and release candidate

```text
Run a threat-model review of runner isolation, secrets, forks, MCP, prompt injection, path traversal, dependency supply chain and telemetry. Add security tests and documented data flows. Pin GitHub Actions by SHA; add Dependabot/code scanning and release workflow. Run the complete acceptance matrix and publish only verified capabilities.
```

## Phase 9 — private beta and monetization validation

```text
Prepare a consented pilot build. Record install friction, report usefulness, runtime, cost and repeated usage. Do not add SaaS features unless design partners ask and commit to a paid test. Update decision confidence from actual evidence. Keep names/emails/source data private.
```

## Phase 10 — hosted control plane (conditional)

```text
Proceed only if paid demand validates hosted shared policies/history. Design Supabase schema and RLS tests before building UI. Use a separate dev project. Implement metadata-only reports, GitHub App with minimal permissions and billing adapter behind a feature flag. No production keys or live billing in development. Validate backup/restore, deletion, cross-tenant isolation and webhook idempotency before public launch.
```

## Phase 11 — production operations

```text
Complete runbooks, SLOs from measured data, alerting, retention/deletion, backups and tested restore, incident response, billing reconciliation, legal review and rollback. Verify current vendor docs and current plan limits. Do not publish unsupported uptime/security/compliance guarantees.
```
