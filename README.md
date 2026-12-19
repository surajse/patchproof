# PatchProof — Open-source product blueprint

> **Working name.** Trademark, domain, package-name, and GitHub namespace availability have not been checked. Rename before public launch.

PatchProof is an open-source-first **pull-request test-evidence layer**. It helps TypeScript teams determine whether their automated tests detect selected behavioral changes—not simply whether tests pass or report line coverage. The initial workflow proposes or evaluates regression tests, runs the repository's test suite, performs bounded mutation testing, and publishes an honest evidence summary to a GitHub pull request.

**It does not prove software is bug-free.** Mutation score describes only the mutations generated and successfully evaluated in the measured scope. It is one signal, not a correctness certificate.

## Why this product

The attached research draft proposed generic AI unit-test generation. That is a useful capability, but an increasingly crowded feature category. PatchProof narrows the promise to **verifiable test effectiveness on AI-assisted pull requests**: every generated or existing test suite is evaluated against selected mutations, with skipped and inconclusive cases disclosed. See [`docs/DECISION_LOG.md`](docs/DECISION_LOG.md) and [`docs/OPPORTUNITY_RESEARCH.md`](docs/OPPORTUNITY_RESEARCH.md).

## Start here

1. [`docs/EXECUTIVE_SUMMARY.md`](docs/EXECUTIVE_SUMMARY.md) — decision and business thesis.
2. [`docs/VALIDATION_AND_GTM.md`](docs/VALIDATION_AND_GTM.md) — validate willingness to pay before a large build.
3. [`docs/PRD.md`](docs/PRD.md) and [`docs/TRD.md`](docs/TRD.md) — product and engineering requirements.
4. [`docs/ANTIGRAVITY_MASTER_PROMPT.md`](docs/ANTIGRAVITY_MASTER_PROMPT.md) and [`docs/CONTINUE_WORKFLOW.md`](docs/CONTINUE_WORKFLOW.md) — agent execution contract.
5. [`docs/MCP_ECOSYSTEM.md`](docs/MCP_ECOSYSTEM.md) — smallest trusted MCP setup.

## Recommended first implementation

Build a TypeScript CLI and GitHub Action first. Keep source code in the customer's CI runner. Use a model adapter with customer-provided keys (BYOK) to propose candidate tests, then execute tests and bounded StrykerJS mutation analysis. Do not build a multi-tenant web dashboard, browser extension, IDE extension, or autonomous merge bot in v0.1.

## Proposed repository layout

```text
patchproof/
├── apps/web/                 # later hosted dashboard
├── packages/cli/             # first product surface
├── packages/core/            # diff parsing, policy, result model
├── packages/providers/       # Gemini + BYOK adapters
├── packages/reporters/       # console, JSON, GitHub summary
├── actions/patchproof/       # composite/action wrapper
├── docs/                     # product, architecture, runbooks
├── evals/                    # fixtures and mutation-evaluation corpus
├── examples/                 # minimal TypeScript fixture
├── .github/workflows/        # CI and release workflows
└── .agents/                  # agent instructions and workspace MCP config
```

The ZIP is a **blueprint repository**, not a finished working application. Build steps, contracts, and starter governance files are included; runtime product code is intentionally not fabricated.

## License and monetization

The blueprint uses Apache-2.0. The proposed community CLI/Action remains free and BYOK. Hosted team features may charge for shared policy management, history, audit, team controls, retention, and support. Licensing does not prevent a third party from hosting a permissively licensed project; distribution, quality, integrations, and trust must earn the business.

## Current status

- [x] Product thesis and explicit decision log
- [x] PRD, TRD, architecture, stack, security, deployment and acceptance plan
- [x] 200-question adversarial founder/customer debate
- [x] Website/UX wireframes, SEO strategy and pillar article draft
- [x] MRR scenarios, demo storyboard and GitHub starter governance
- [x] MCP provider recommendations and Antigravity continue workflow
- [ ] Customer interviews and paid design partners (not yet performed)
- [ ] Product implementation, benchmark results, production launch

Last research review: **20 December 2026**. Vendor capabilities and prices should be rechecked before implementation because they change.
