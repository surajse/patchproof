# Decision log

## ADR-0001: Choose PatchProof over generic AI test generation

- **Status:** Proposed; validate before full build.
- **Decision:** Build a PR test-effectiveness report for TypeScript, with optional AI-assisted test generation and bounded mutation analysis.
- **Why:** Generic generation is commoditizing. Developers need to know whether tests catch behavior changes. Mutation testing provides an observable, though imperfect, signal. StrykerJS supports JS/TS mutation testing and popular test-runner integrations. Research published as a 2026 preprint also studies LLM test generation under software evolution and reports that coverage alone may not reflect semantic adequacy; treat it as preliminary evidence, not a universal result.
- **Alternatives considered:** generic AI test authoring; AI code review; AI documentation generation; CI failure diagnosis; code migration. The selected idea has a narrower outcome and an objective evaluation method, but also higher runtime cost and a learning curve.
- **Reversal evidence:** If teams do not understand mutation scores, mutation runtime is unacceptable, an incumbent bundles equivalent reporting, or design partners will not pay, pivot to a narrower CI regression-risk report or a vertical-specific test-quality workflow.

## ADR-0002: CLI and GitHub Action before SaaS dashboard

- **Status:** Proposed.
- **Decision:** The first executable product runs in the customer's GitHub Actions runner; SaaS control plane is deferred.
- **Rationale:** Reduces source-code custody risk and infra cost. It meets developers in an existing workflow. It also limits our ability to provide centralized history until later.
- **Reversal evidence:** Customers explicitly request centralized policies, reporting, and cross-repository trend history and will pay for them.

## ADR-0003: TypeScript-first, not multi-language

- **Status:** Proposed.
- **Decision:** Start with TypeScript/JavaScript, Jest/Vitest/Node test runner detection; expand only after benchmark and retention evidence.
- **Rationale:** A solo founder needs one reliable language/test-runner matrix. Mutation frameworks and ecosystem maturity reduce execution risk.

## ADR-0004: Apache-2.0 community edition

- **Status:** Proposed.
- **Decision:** Apache-2.0 for CLI, Action and core contracts.
- **Rationale:** Commercially permissive, includes explicit patent grant and termination terms. This supports adoption but does not prevent competitors from hosting the OSS code. Hosted service value must come from superior operation, governance, support, trust and workflow integrations. Obtain legal advice before adopting contributor IP terms or dual licensing.

## Decision confidence and unknowns

| Hypothesis | Confidence | Evidence still required |
|---|---:|---|
| Mutation score adds useful information to passing tests | Medium | Benchmark with developers; correlate reports with test changes and seeded defects |
| Teams install a CI Action for this purpose | Low–medium | 3–5 private-repo pilots |
| Team buyers pay $99–$299/month | Low | Paid pilot or signed LOI with explicit price |
| GitHub Actions runtime is acceptable | Medium-low | 20 PR benchmark with duration and compute cost |
| OSS distribution can create efficient acquisition | Low | Activation and retention cohort data |

No customer interviews, pilots, contracts, or benchmark executions have been completed as part of this blueprint.
