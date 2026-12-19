# Architecture and implementation sequence

## MVP topology

```text
GitHub pull request
      │
      ▼
GitHub Actions runner (customer-controlled)
      │
      ├── inspect diff / package / test config
      ├── baseline test run
      ├── optional BYOK model call (minimal source context)
      ├── validate candidate test patch in disposable worktree
      ├── run candidate tests
      ├── bounded StrykerJS mutation run
      └── normalize outcomes + write JSON/Markdown
                    │
                    ▼
             PR summary/artifact
```

## Later hosted topology

```text
Next.js dashboard ── Supabase Auth/Postgres (RLS)
       │                         ▲
       ├── GitHub App metadata    │ signed report upload
       │                         │
       └── Dodo billing/webhooks  └── customer CI runner

Hostinger or another Node-capable host may serve the web/API layer.
Mutation/test execution stays inside customer CI unless a separately isolated runner service is justified.
```

## Key design decisions

- **Modular monolith first:** core packages inside a TypeScript workspace; no microservices.
- **CI-native execution:** no centralized repository clone service in v0.1.
- **BYOK optional AI:** the product works without AI, preserving a test-verification path and avoiding token subsidy.
- **StrykerJS as engine:** don't write custom mutation operators before evidence shows a gap.
- **Portable reports:** stable JSON schema enables GitHub, hosted dashboard and future CI providers.
- **No auto-merge:** output is an engineering signal; humans retain control.

## Build order and dependency graph

1. Research/interviews + threat model.
2. Fixture repositories + report schema.
3. Baseline runner + Git diff scope resolver.
4. StrykerJS adapter + outcome normalizer.
5. CLI output and regression tests.
6. GitHub Action and permissions tests.
7. Optional AI suggestion provider + secure patch validation.
8. Benchmark and private beta.
9. Hosted workspace, auth, policies, history only if paid demand.
10. Dodo billing and production runbooks after hosted product has paying users.

## Design constraints

- Scope must be explicit and reproducible.
- Every score has an explicit denominator.
- Inconclusive is not success or failure.
- The tool must fail closed on unsafe patch paths and missing required safety config.
- Optional provider failure must not invalidate an otherwise valid deterministic verification report.
