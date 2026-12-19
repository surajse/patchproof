# Testing and release acceptance

## Test pyramid

- Unit: config parser, path resolver, schema normalizer, denominator formula, redaction.
- Integration: Git diff, baseline runner, Stryker adapter and test-runner matrix.
- Security: malicious filenames, symlinks, prompt injection, fork PR secrets, path traversal, dependency/script boundary.
- Golden fixtures: baseline fail, docs-only diff, test-only diff, generated-only, zero mutants, timeouts, equivalent mutants, flaky tests, mutation compile errors.
- E2E: GitHub Action on fixture repo and sample PR; verify summary and artifacts.
- Hosted phase: auth/RLS cross-workspace tests, billing webhook replay, entitlement consistency, retention/deletion and backup restore.

## Release acceptance gates

1. Report schema is versioned and tested.
2. Baseline failure is distinct from mutation outcome.
3. All mutation result categories are preserved and denominator is explicit.
4. Zero denominator returns null/not applicable, not 100% or 0%.
5. Timeouts/inconclusive are never counted as kills.
6. AI patch paths are restricted and model output is validated.
7. No model output can execute shell commands or commit automatically.
8. GitHub Action has minimum permissions and safe fork behavior.
9. All supported Node/test-runner versions are tested and documented.
10. Every release has changelog, known limitations and security review.

## Benchmark protocol

Use 20 representative PRs across at least 5 permissioned TypeScript repositories. Record repo category, test runner/version, changed files, baseline command/runtime, mutation engine/version/config, mutation budget, raw category counts, report usefulness rating, false-positive/equivalent classification and incremental runtime. Ensure consent and do not publish private code or identify customers without permission.

## Proposed initial thresholds (validate / revise)

- No safety/secret-leak failures in dedicated security fixtures.
- No mutation count classification bugs in unit/integration fixtures.
- At least 90% of supported fixture runs produce complete or explicitly classified inconclusive reports.
- Median added runtime and p95 measured, with threshold chosen jointly with pilot teams.
- At least 70% of pilot report reviewers rate usefulness 4/5 or 5/5 before broader release.

These are proposed gates, not measured results. Do not advertise benchmark success until executed on a disclosed dataset.
