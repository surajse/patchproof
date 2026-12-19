# Product requirements document (PRD)

- **Product:** PatchProof (working name)
- **Version:** MVP 0.1 proposal
- **Status:** Draft for validation
- **Primary platform:** TypeScript CLI + GitHub Actions

## 1. Problem statement

Teams can have green CI and high line coverage while important behavior remains untested. AI coding agents can increase the rate of code changes and test generation, but developers still need to assess whether tests detect meaningful behavior changes. Mutation testing offers a bounded signal by introducing controlled code changes and observing whether tests fail. It is not a correctness proof and can generate equivalent or unrepresentative mutants.

## 2. Goals

1. Produce a transparent, reproducible test-effectiveness report for a pull request.
2. Keep code execution in the customer's CI runner by default.
3. Start with TypeScript/JavaScript and a small, explicitly tested test-runner matrix.
4. Make AI test suggestions optional, reviewable and provider-neutral.
5. Keep runtime, model usage and CI permissions bounded and visible.
6. Establish enough evidence to decide whether hosted team features deserve investment.

## 3. Non-goals

- Prove an application is bug-free or safe.
- Replace unit, integration, end-to-end testing, code review, static analysis or security scanning.
- Support every programming language/framework in v0.1.
- Auto-merge pull requests or silently rewrite existing tests.
- Execute user code on PatchProof's SaaS backend.
- Build a general-purpose coding agent, CI provider or test management platform.

## 4. Personas and JTBD

| Persona | Job to be done | Success outcome |
|---|---|---|
| Staff engineer | Determine whether tests meaningfully protect changed behavior | Reproducible report and inspectable survivors |
| Engineering manager | Reduce regression risk without slowing PRs excessively | Team-level evidence, runtime/cost controls |
| Developer | Find missing assertions and improve tests | Local repro command and clear suggested patch |
| Platform/security engineer | Approve a CI integration safely | Minimal permissions, source stays in CI, auditable data flow |

## 5. User journey

1. Developer adds PatchProof Action to an example or private repository.
2. Action checks out the base/head revisions with safe permissions.
3. CLI detects changed code, test runner and package boundaries.
4. Baseline tests run. If baseline fails, mutation scoring stops and the failure is reported.
5. Optional AI mode proposes narrowly scoped tests in a temporary worktree. User must opt in to external model processing.
6. Candidate tests pass typecheck/lint and the baseline test suite.
7. Bounded mutation analysis evaluates the selected mutants.
8. Action posts a Markdown summary and uploads machine-readable detail.
9. Developer inspects survivors, can refine tests, rerun locally, or mark a mutation as equivalent with a reason.

## 6. Functional requirements

### FR-01 CLI
- `patchproof init` generates a starter config without overwriting existing files.
- `patchproof doctor` reports Node, package manager, detected test runner, unsupported config and permissions.
- `patchproof verify --base <ref>` runs baseline tests and bounded mutation analysis.
- `patchproof report --format markdown|json` renders the report.
- Exit codes distinguish success, policy failure, baseline test failure, configuration error and infrastructure/inconclusive result.

### FR-02 Change scope
- Detect base/head SHA and changed files using Git.
- Exclude generated, vendored, build and dependency directories by default.
- Resolve monorepo package boundaries when configuration permits.
- Any skipped path and reason must appear in the report.

### FR-03 Test runner discovery
- Read package scripts and installed packages; never infer a runner only from a filename.
- MVP test support must be explicitly verified for pinned versions of Jest and Vitest / Node test runner.
- Unknown runners require a documented custom command and must not be labelled fully supported by detection alone.

### FR-04 AI test suggestion (optional)
- Support a provider adapter, starting with Gemini API when available and configured.
- The user explicitly enables model processing and supplies a key (BYOK) in v0.1.
- Prompt contains only changed source, relevant tests/config and explicit task instructions; do not upload full repository by default.
- Output must conform to a schema and be constrained to approved test paths.
- Suggestions are diffs, not direct commits. Human review is required.
- Record provider/model, prompt version, token usage if provided, and failure status.

### FR-05 Execution
- Run in disposable worktree or isolated CI job, bounded by timeout and resource budget.
- Never expose production credentials to test execution.
- Baseline tests must pass before mutation results can be reported.
- Classify killed, survived, timeout, compile error, runtime error, ignored/equivalent and not-run outcomes separately.
- A failed test is not automatically a killed mutant unless the engine can attribute the failure to the mutation.

### FR-06 Mutation report
- Show exact source scope, mutation engine and version, test runner version, config hash, base/head SHA, duration and resource limits.
- Show numerator and denominator used for mutation score and every excluded category.
- Provide top surviving mutants with location and local reproduction command.
- State the caveat: the report measures only selected generated mutations, not all possible defects.

### FR-07 GitHub integration
- Run on `pull_request` with minimum token permissions.
- Do not use `pull_request_target` to execute untrusted PR code with privileged secrets.
- Do not expose API keys to fork pull requests.
- Publish a summary; do not push test changes or commit automatically in MVP.
- Default status is advisory; configurable policies can be added after noise is measured.

### FR-08 Configuration and policy
- Support `.patchproof.yml` with schema version, included paths, excluded paths, test command, mutation budget, timeout, provider opt-in and reporting policy.
- Validate unknown keys and invalid glob syntax.
- Policy changes must be versioned and included in the run report.

### FR-09 Telemetry
- Default OSS CLI telemetry off.
- Opt-in telemetry may capture command duration, version, success and coarse feature usage; never source, test bodies, secrets or model prompts.
- Provide an environment variable and config switch to disable telemetry.

## 7. MVP acceptance criteria

All thresholds below are hypotheses for the benchmark and must be calibrated before public claims:

- Runs successfully on at least 20 representative PRs across 5 permissioned TypeScript repositories.
- Correctly identifies baseline test failures separately from mutation outcomes in all fixture tests.
- Every reported mutation has a terminal status and source location; denominator is reproducible from raw results.
- No model suggestion can write outside the approved test directory or modify production code paths.
- A malicious fixture repository cannot read CI secrets or write outside the disposable checkout in security tests.
- CLI and Action outputs agree for the same pinned tool/config version.
- Median incremental runtime and p95 runtime are recorded; no latency claim until benchmarked.
- At least 70% of pilot reviewers rate reports useful/very useful before expanding to hosted product (proposed gate, not current result).

## 8. Edge cases

- Empty diff, docs-only diff, test-only diff, generated-only changes.
- Missing package lock, unsupported package manager, monorepo workspace.
- Existing test baseline failures, flaky tests, test requiring database/service.
- Mutant compile failures, timeouts, equivalent mutants, nondeterministic tests.
- Large source files, circular imports, dynamic import, path aliases.
- Fork PR, Dependabot PR, missing base branch, shallow clone.
- Model timeout, malformed JSON, unsupported file path, provider refusal.
- Cancellation, CI runner termination, low disk space, tool version drift.

## 9. Permissions and roles

MVP has no hosted roles. GitHub Action permissions should be minimum required. If a hosted control plane is added: `owner`, `admin`, `developer`, `viewer`; permission checks must be enforced server-side and with Postgres RLS, not just UI hiding.

## 10. Analytics and success metrics

**North Star:** Weekly active repositories with completed, actionable reports.

Supporting metrics:
- install-to-first-successful-run conversion;
- report opens / drill-down rate;
- actionable survivor rate and reviewer usefulness rating;
- repeat report use per repo/week;
- added CI duration and compute cost;
- baseline failure and inconclusive rates;
- paid conversion, MRR, gross margin, churn and support load (hosted phase).

Do not optimize for generated tests count or mutation score in isolation; both can be gamed.

## 11. Release plan

- **0.1 Research prototype:** run StrykerJS and format a report manually/CLI.
- **0.2 CLI beta:** config, runner detection, bounded analysis, JSON/Markdown artifacts.
- **0.3 GitHub Action:** secure PR workflow, annotations/summary, public docs.
- **0.4 Optional AI suggestions:** BYOK, schema validation, diff-only prompt, sandboxed review patch.
- **1.0 stable OSS:** supported runtime matrix, reproducible tests, signed release, security policy.
- **Hosted alpha:** only after pilot demand: team policies, history, audit and entitlements.

## 12. Accessibility and UX

CLI must be readable without color, support non-TTY output, explain exit status and avoid color-only meaning. Hosted UI (later) targets WCAG 2.2 AA, keyboard navigation, semantic controls, contrast, reduced motion and accessible chart alternatives.
