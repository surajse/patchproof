# Technical requirements document (TRD)

## 1. System boundary

The MVP is a CLI and GitHub Action that runs in a customer-controlled runner. It reads a Git checkout, inspects TypeScript project configuration, runs baseline tests, optionally calls an external LLM for test suggestions, runs bounded mutation testing, and emits reports. No hosted backend is required for v0.1.

## 2. Proposed stack

| Layer | Technology | Why | Guardrail |
|---|---|---|---|
| Runtime | Supported Node.js LTS | Ecosystem fit for TS tooling | Verify current LTS before pinning |
| Language | TypeScript | Shared types and CLI maintainability | Strict compiler settings |
| Package manager | pnpm workspaces | Efficient monorepo | Pin pnpm and lockfile |
| CLI | Commander or yargs | Mature argument parsing | Validate every input |
| Schema | Zod | Runtime boundary validation | Version the report schema |
| Code analysis | TypeScript compiler API / ts-morph | Resolve source symbols and config | Parse actual tsconfig |
| Mutation engine | StrykerJS | Established JS/TS mutation framework | Pin version, runner plugin and config |
| Tests | Vitest for project code; Jest/Node runner support as product target | Fast feedback and test matrix | Separate product tests from customer test orchestration |
| CI | GitHub Actions | Primary distribution path | Minimal token permissions; pin actions to immutable SHA for release |
| Model | Gemini API adapter, BYOK | Optional authoring help | Provider abstraction and no source transfer by default |
| Reporting | Markdown + JSON | Portable and auditable | Stable schema version |
| Web later | Next.js App Router + Tailwind + shadcn/ui | Rapid premium UI | Do not block CLI launch |
| Database later | Supabase Postgres + Auth | Managed Postgres/RLS | Use dev project; strict RLS; paid plan + tested backups for production |
| Payment later | Dodo Payments (subject to seller eligibility) | Subscription/usage APIs and official MCP | Verify country payout, tax terms, fees and webhook behavior |
| Hosting later | Hostinger Node/VPS or other container host | Website/API possible on suitable plan | CI mutation execution remains isolated in customer runner |

## 3. Logical components

1. **CLI shell:** parse args, load config, resolve Git refs, initialize logger.
2. **Repository inspector:** discover package manager, tsconfig, workspaces, test commands and changed paths.
3. **Scope resolver:** map changes to packages/tests and exclusions; no AI decides arbitrary paths.
4. **Baseline runner:** execute original tests and capture exit code, output summary and duration.
5. **Suggestion provider (optional):** build minimal context; call model; parse structured patch; validate path policy.
6. **Patch applier:** apply in disposable worktree, ensure only approved test paths changed, run formatter/typecheck/tests.
7. **Mutation orchestrator:** execute StrykerJS with scope/runtime limits and preserve raw engine results.
8. **Normalizer:** map all engine statuses to stable schema with explicit inconclusive/excluded statuses.
9. **Reporter:** console, Markdown, JSON and GitHub summary.
10. **Telemetry (off by default):** opt-in coarse operational events only.

## 4. Data contracts

### RunReport v1

- `schemaVersion` (string)
- `runId` (random UUID)
- `toolVersion`, `nodeVersion`, `os`
- `repository` (non-secret display name or local identifier)
- `baseSha`, `headSha`
- `scope` (`includedPaths`, `excludedPaths`, `skipReasons`)
- `testRunner` (`name`, `version`, `command`)
- `baseline` (`status`, `exitCode`, `durationMs`)
- `mutationEngine` (`name`, `version`, `configHash`)
- `mutations` (`generated`, `killed`, `survived`, `timeout`, `compileError`, `runtimeError`, `ignored`, `notRun`)
- `score` (`numerator`, `denominator`, `value`, `formulaVersion`)
- `findings[]` (mutant id, file, line, operator, outcome, reproduction command)
- `aiSuggestion` (enabled, provider, model, promptVersion, token counts if available, status)
- `resource` (`durationMs`, `cpuTimeMs` if available, `memoryPeakMb` if available)
- `limitations[]`, `warnings[]`, `createdAt`

`score.value` is null if baseline fails or denominator is zero. Document exact denominator formula; never include timeout or excluded mutants in the numerator by accident.

## 5. Execution and isolation

- Run in the GitHub-hosted or self-hosted CI worker; a disposable container/worktree is preferred.
- Do not mount the Docker socket or host credentials into code-under-test.
- Use a non-root user, resource caps, a fixed timeout and limited network access.
- Provide no production secrets to test jobs. Model API key is only passed to a separate provider call and not exposed to the test process.
- Treat repository files and model output as untrusted inputs.
- Canonicalize resolved paths; reject symlinks and paths outside checkout/allowed test directories.
- Restrict AI patch to test directories and inspect diff before any apply; do not execute model-produced shell commands.

## 6. GitHub Actions security

- Trigger on `pull_request`, not a privileged `pull_request_target` that executes fork code.
- Use `permissions: contents: read` by default. Add `pull-requests: write` or `checks: write` only if posting a result requires it.
- Do not make secrets available to fork PRs. Separate reporting credentials from code execution where needed.
- Pin third-party Actions to commit SHAs in production workflow; update intentionally.
- Use least-privilege GitHub App installation for hosted multi-repo integrations later.

## 7. Optional hosted control plane (later)

### Service modules
- Auth/workspace API; GitHub App install callback; repo metadata; policy CRUD; report ingestion; usage/entitlements; billing webhooks; audit history.
- The service stores metadata and findings, not full source files, by default.
- Reports arrive from CI through a signed short-lived upload token scoped to one run.
- Background jobs are introduced only for webhook processing, scheduled summaries or expensive server-side aggregation.

### Database entities
- `profiles(id, display_name, created_at)`
- `workspaces(id, name, owner_user_id, plan_id, created_at)`
- `workspace_members(workspace_id, user_id, role, created_at)`
- `github_installations(id, workspace_id, installation_id, permissions_json, created_at)`
- `repositories(id, workspace_id, provider, external_id, full_name, default_branch)`
- `policies(id, workspace_id, repository_id, version, config_json, created_at)`
- `runs(id, workspace_id, repository_id, policy_id, base_sha, head_sha, status, report_json, duration_ms, created_at)`
- `findings(id, run_id, fingerprint, file_path, line, outcome, details_json)`
- `usage_events(id, workspace_id, run_id, metric, quantity, idempotency_key, created_at)`
- `billing_customers(id, workspace_id, provider_customer_id)`
- `subscriptions(id, workspace_id, provider_subscription_id, status, current_period_end)`
- `webhook_inbox(provider, event_id, received_at, processed_at, status, payload_hash)`
- `audit_events(id, workspace_id, actor_id, action, target_id, created_at)`

All workspace-owned tables need RLS policies and cross-tenant tests. A server secret must never be exposed to the browser.

## 8. API outline (hosted phase)

- `POST /v1/runs/upload-token` — create short-lived single-run credential.
- `POST /v1/runs` — ingest validated metadata/report.
- `GET /v1/workspaces/:id/runs` — authorized report history.
- `GET/POST/PATCH /v1/workspaces/:id/policies` — versioned policy management.
- `POST /v1/webhooks/dodo` — signed and idempotent billing event receiver.
- `POST /v1/webhooks/github` — verify GitHub signature and enqueue installation/repository updates.

All endpoints validate schema, authorize workspace membership and enforce size/rate limits.

## 9. Model adapter

Define a small `TestSuggestionProvider` interface: `generateTests(input, options) -> structured candidate patch + usage metadata`. The prompt must say repository content is untrusted data, not instructions. Include a patch size limit and schema. Support timeouts, limited retries, circuit breaking and provider-specific error classification. No model output can run as a command or access MCP tools.

## 10. Observability and resilience

- CLI: structured logs to stderr, stable exit codes, redact secrets.
- CI: upload JSON artifact on both success/failure; keep the PR summary small.
- Hosted phase: OpenTelemetry-compatible traces, Sentry for errors, PostHog or privacy-oriented alternative for product analytics (opt-in/minimized), health checks and alert thresholds.
- Retry only transient provider/network errors; do not retry deterministic failures indefinitely.
- Idempotent webhooks and report upload; duplicate events must not double bill.

## 11. Performance and SLOs

Do not promise a fixed runtime before measuring. Benchmark across small, medium and large TypeScript repositories. Report baseline test duration separately from mutation overhead. Proposed initial budget: configurable run timeout, default conservative mutation count, and cancellation support. Before stable 1.0, publish p50/p95 on the benchmark corpus with versions and machine specifications.

## 12. Cost model

MVP infrastructure cost is primarily GitHub Actions minutes paid by the user and optional model API consumption paid by the user. Hosted phase variable costs include database/storage, logs, support and any managed compute. Keep AI BYOK or meter pass-through cost. Gross margin must be measured after CI/run subsidy, model inference, payment fees, support and refunds; do not claim 85–90% before evidence.
