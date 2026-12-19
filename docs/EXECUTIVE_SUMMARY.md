# Executive summary — PatchProof

## Decision

Build **PatchProof**, a TypeScript-first, open-source pull-request verification layer that reports whether selected automated tests detect selected behavioral mutations. Begin as a CLI + GitHub Action running inside the customer's CI environment. Use an LLM only as an optional test-authoring assistant; deterministic test execution and mutation analysis are the product's evidence layer.

**One-line value proposition:** “Know whether your tests catch the changes that matter—not just whether they pass.”

**Ambition:** This is a venture-scale hypothesis, not a billion-dollar prediction or guarantee. A $1B outcome requires unusually strong product-market fit, distribution, retention, margins, market expansion, and execution. None has yet been demonstrated.

## Why this wedge

Generic AI test generation is already served by IDE assistants and focused vendors. Diffblue, for example, positions AI-assisted unit-test generation and maintenance for Java/Kotlin; GitHub Copilot offers agentic code-review workflows; Qodo markets AI code review and quality capabilities. Competing on “we generate tests too” is weak. PatchProof instead makes test effectiveness visible by reporting selected mutation outcomes and the limits of that measurement. This wedge still has competitors and can be copied; differentiation must be proven through developer experience, credible reporting, low-friction CI adoption, reproducible evaluation, and ecosystem trust.

## First customer

A 5–50 engineer TypeScript/Node.js or React product team that:
- merges frequent pull requests;
- relies on Jest, Vitest, or Node's test runner;
- uses GitHub Actions;
- is adopting AI coding agents and worries that passing tests may be shallow;
- can trial a CI action without a long procurement cycle.

Initial economic buyer: engineering manager or CTO. Daily user: developer / tech lead. Security reviewer: platform or security engineer.

## MVP boundary

1. Parse a pull-request diff and map changed TypeScript modules to relevant tests.
2. Optionally propose focused test additions through a provider adapter (Gemini first; BYOK).
3. Apply candidate changes in a disposable worktree, under path restrictions.
4. Run formatting, typecheck, the project's tests, and bounded StrykerJS mutation analysis.
5. Publish a report containing baseline, changed files, tests run, mutants generated, killed/survived/timeout/ignored counts, score denominator, runtime, model/provider, and explicit caveats.
6. Default to advisory status. Never auto-merge or claim correctness.

Do **not** build a broad autonomous coding platform, all-language support, an IDE extension, self-hosted model serving, enterprise SSO, or a hosted dashboard before usage evidence supports them.

## Revenue hypothesis

- Community CLI/GitHub Action: free, Apache-2.0, customer-supplied model key.
- Team: illustrative $99/month for shared policies, history, retention and team reporting.
- Growth: illustrative $299/month for higher run limits, organization rules, audit export and integrations.
- Enterprise: negotiated annual contract for SSO, private deployment options, retention controls, support and procurement requirements.

Hosted SaaS should initially store run metadata and policy settings—not source code—unless a customer explicitly opts into additional processing. Usage limits must prevent surprise model and CI bills.

## Go/no-go recommendation

Do not spend months building SaaS infrastructure first. Run a 3-week validation sprint: 15–20 customer conversations, 20 representative TypeScript PR benchmarks, a command-line prototype, and at least 3 design partners willing to run it on private repositories. Continue only if reports are trusted, runtime/cost are acceptable, and buyers express concrete adoption or payment intent.

## Confidence

**Moderate-low for the business; moderate for technical feasibility.** Mutation testing and TypeScript tooling are established techniques. The unresolved question is whether teams value a dedicated PR evidence product enough to install, trust, and pay for it in a crowded developer-tools market.

## Founder success metric

The North Star for the first 90 days is not repository stars or generated-test count. It is **weekly active repositories with a verified, actionable PR report**, plus report usefulness and paid conversion from teams that repeatedly use it.
