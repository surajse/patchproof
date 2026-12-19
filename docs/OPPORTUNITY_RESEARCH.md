# Opportunity research

## Opportunity definition

**PatchProof** tests the tests. It reports whether selected tests detect selected programmatic behavioral changes (mutants) in code touched by a pull request. It can optionally use an LLM to suggest candidate regression tests, but it does not equate generated code or line coverage with test quality.

## Market signals

- Software-testing is a large category, but category revenue is **not** PatchProof's addressable market. A commercial research estimate places the overall software-testing market at approximately $52.7B in 2026; that broad number includes services, enterprise platforms, automation and many unrelated spend categories. It should not be used as a PatchProof TAM claim.
- Stack Overflow's 2025 survey reported widespread AI-tool use/plans among respondents while also reporting substantial distrust. This supports the need to provide inspectable evidence, not an assumption that every developer wants another AI tool.
- StrykerJS demonstrates an existing mutation-testing ecosystem for JavaScript/TypeScript and several test runners. This reduces the need to invent mutation infrastructure, but also means the product must add workflow value beyond wrapping Stryker.
- A March 2026 arXiv preprint evaluates LLM-based test generation under software evolution. It is preliminary and not proof that PatchProof's approach will produce business value.

## Competitive map

| Category | Representative alternative | Existing strength | PatchProof response |
|---|---|---|---|
| AI test generation | Diffblue Cover (Java/Kotlin focus) | Automated unit-test generation and maintenance | Avoid “generation only”; make effectiveness evidence the core |
| AI code review | GitHub Copilot code review | Fits GitHub review workflows | Complement rather than compete on general review; report mutation evidence |
| AI code quality/review | Qodo | PR-level quality and standards | Integrate into workflows only where useful; differentiate on transparent mutation results |
| Open-source mutation testing | StrykerJS | Mutates code and evaluates tests | Use as engine; add diff-aware orchestration, clear reporting and product UX |
| Test coverage | Istanbul/coverage tools | Line/branch coverage | Explain why coverage is not the whole test-effectiveness story |
| Developer agent | Antigravity, IDE agents | Can write tests and edit code | Become a neutral verifier for changes produced by any agent or human |

Competitors' feature sets change quickly. Re-run a product comparison before launch. “No competitors” is not a valid positioning claim.

## Initial ideal customer profile

- 5–50 developers, TypeScript-heavy product.
- GitHub-hosted repositories and GitHub Actions.
- Jest/Vitest/Node test runner.
- AI-assisted code generation or high PR throughput.
- Pain: green CI but production regressions, flaky tests, low confidence in generated tests, or no proof that tests catch meaningful behavior changes.

## Buyer hypotheses to test

1. Engineering manager wants fewer escaped regressions and less time spent reviewing low-value tests.
2. Staff engineer wants transparent evidence and control over mutation scope.
3. CTO wants confidence in AI-generated changes without introducing a new opaque “AI quality score.”
4. Security team wants no source-code upload, minimal GitHub permissions, predictable retention and no unreviewed code execution.

## Bottom-up market model (illustrative, not a TAM fact)

Start from the reachable beachhead, not a global developer headcount:

`Annual reachable revenue = number of target teams × annual contract value × achievable adoption share`.

Example scenario only: 10,000 qualified TypeScript teams × $3,000 annual spend × 1% adoption = $300,000 ARR; 10% adoption = $3M ARR. This is a sensitivity model, not a market-size estimate. Validate team counts using public GitHub ecosystem signals and a defined firmographic database before making investor claims.

A more useful first market-sizing exercise: build a list of 200 reachable TypeScript teams (OSS maintainers, local SaaS firms, agencies, developer communities), qualify 50, interview 20, pilot with 5, and obtain 3 paid commitments. Report conversion at each stage.

## Alternatives ranked

1. **PatchProof — PR test-effectiveness evidence.** Selected. Distinct measurable wedge, good founder/technical fit, can begin OSS-first.
2. **Flaky-test root-cause assistant.** Strong recurring CI pain and objective signals; however CI noise, test environment variability and vendor competition create hard attribution problems.
3. **AI-assisted dependency/API migration verifier.** High-value project work, but lower frequency and more one-off purchase behavior unless focused on a specific ecosystem.
4. **Production incident-to-regression-test workflow.** Strong ROI story; needs production telemetry access and sensitive-data handling, raising integration and sales complexity.
5. **Generic AI unit-test generation.** Easier demo, weaker differentiation and direct competition from IDE agents and test vendors.

## What would invalidate the idea

- Engineers do not understand or trust mutation metrics after a short explanation.
- Mutation runtimes exceed the team's acceptable CI budget.
- Teams already have a satisfactory bundled process or do not prioritize test quality.
- The product reports many false positives, equivalent mutants, or irrelevant mutations.
- No target buyer agrees to pay after experiencing reports on their code.
- OSS usage creates support cost without repeat use or hosted conversion.

## Research caveats

No primary customer interviews or proprietary market dataset were collected for this blueprint. Published market estimates and surveys are contextual signals only. The product name is provisional. All pricing, revenue scenarios and market counts are assumptions until tested.
