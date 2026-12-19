# Build state (blueprint repository)

Last updated: 20 December 2026

## Current status

- State: blueprint prepared; product implementation not started.
- Product name: PatchProof (working title; clearance not done).
- Repo: this archive is a blueprint repo, not a published GitHub repository.
- Runtime code: not included; do not imply a runnable CLI exists.

## Completed in this blueprint

- [x] Product decision and alternatives
- [x] PRD / TRD / architecture / stack
- [x] 200 adversarial questions and answers (verified count)
- [x] UX wireframes / SEO strategy / pillar article / demo storyboard
- [x] Pricing hypotheses and MRR arithmetic scenarios
- [x] GitHub governance / license / Antigravity prompts / MCP guidance
- [x] Validation, security, deployment and acceptance plans
- [x] Initial agent repository audit (`docs/AGENT_AUDIT.md`)
- [x] Customer validation kit (`docs/VALIDATION_KIT.md`)

## Completed tasks

- [x] Initial agent repository audit (`docs/AGENT_AUDIT.md`)
- [x] Customer validation kit (`docs/VALIDATION_KIT.md`)
- [x] `PP-010`: TypeScript pnpm workspace, `tsconfig.base.json`, `vitest.config.ts`, `@patchproof/core`, and `@patchproof/cli` scaffolds.
- [x] `PP-011`: Report schema v1 (`zod`) in `@patchproof/core` with strict validation, explicit denominator/excluded/inconclusive fields, and unit tests.
- [x] `PP-012`: Config validation schema (`zod`) in `@patchproof/core` and `doctor` environment check logic in `@patchproof/cli` with unit tests.
- [x] `PP-013`: Git base/head diff parsing and safe file-scope resolution in `@patchproof/core` (rejecting path traversal and absolute paths) with unit tests.
- [x] `PP-014`: Baseline test result normalization and stable CLI exit codes in `@patchproof/core` with unit tests.
- [x] `PP-015`: StrykerJS JSON report normalization (`mapStrykerStatus`, `summarizeMutants`, `normalizeStrykerReport`) in `@patchproof/core` with unit tests.
- [x] `PP-016`: `@patchproof/reporters` package with console, Markdown, and JSON reporters and unit tests.
- [x] `PP-017`: Secret-redaction utilities (`redactSecrets`, `sanitizeReportNote`) in `@patchproof/core` with unit tests.
- [x] `PP-019`: Runnable CLI entrypoint (`packages/cli/src/bin.ts`, `bin: patchproof`) supporting `--help`, `--version`, and `doctor` (real Node.js and Git detection) with unit tests.
- [x] `PP-020`: Fixed `isMain` check with `pathToFileURL` and added `actions/patchproof/action.yml` composite GitHub Action wrapper with minimal permissions and safe defaults.
- [x] `PP-021`: Added `.github/workflows/ci.yml` with minimal `contents: read` permissions running frozen install, build, typecheck, test, and CLI `doctor` smoke test.
- [x] `PP-022`: Created `@patchproof/providers` with `TestSuggestionProvider` interface, strict Zod output schema (`SuggestedTestPatchSchema`, rejecting path traversal), `assertExplicitOptIn`, and `DisabledSuggestionProvider` default with unit tests.
- [x] `PP-018` (fixture): Created minimal reproducible TypeScript fixture under `examples/minimal-ts/` with an intentional `>= 100` boundary test gap.
- [x] `PP-019b`: Wired `patchproof report --input <stryker.json> --format <console|markdown|json>` in `@patchproof/cli` with unit tests.
- [x] `PP-018` (real StrykerJS smoke benchmark): Ran StrykerJS v10.2.0 + `@stryker-mutator/vitest-runner` v10.2.0 on `examples/minimal-ts/src/pricing.ts` (Node v24.21.0, Windows, pnpm). Found explicit `"plugins": ["@stryker-mutator/vitest-runner"]` is required under pnpm strict isolation. Result: 7 generated, 6 killed, 1 survived (`EqualityOperator` at line 2: `>=` → `>`), 85.71% mutation score in 9s. Verified `node packages/cli/dist/bin.js report --input examples/minimal-ts/reports/mutation.json --format markdown` matches StrykerJS output.

## Verification evidence (`PP-018` smoke benchmark, 20 December 2026)

- `pnpm.cmd exec stryker run examples/minimal-ts/stryker.config.json` — exit 0 — 7 mutants, 6 killed, 1 survived (`85.71%`), 9s.
- `node packages/cli/dist/bin.js report --input examples/minimal-ts/reports/mutation.json --format markdown` — exit 0 — accurately reported `85.71%`, `7 of 7 generated`, and surviving `examples/minimal-ts/src/pricing.ts:2 — EqualityOperator`.

## Not completed

- [ ] Customer interviews or design partners (`PP-001`–`PP-005`, founder-led)
- [ ] Real StrykerJS 20-PR benchmark execution (`PP-018` benchmark)
- [ ] Local `git init` and pushing to GitHub (requires founder approval)
- [ ] Hosted app, database and billing implementation (conditional)
- [ ] Payment account eligibility and tax/legal review
- [ ] Production security audit, backups/restore and launch

## Next task

Founder-gated: initialize Git (`git init`) / push to GitHub for CI execution, and conduct Phase 0 buyer interviews (`PP-001`–`PP-005`) using `docs/VALIDATION_KIT.md`.
