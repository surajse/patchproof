# Mutation testing for TypeScript: how to tell whether your tests detect bugs

**SEO title:** Mutation Testing for TypeScript: A Practical Guide  
**Slug:** `/blog/mutation-testing-typescript/`  
**Meta description:** Learn how mutation testing complements code coverage in TypeScript. Explore StrykerJS, CI workflows, result interpretation and common pitfalls.  
**Primary query:** mutation testing TypeScript  
**Audience:** TypeScript developers, staff engineers and engineering managers.

> Editorial note: This is a publishable draft, but every CLI option and compatibility statement must be tested against the exact StrykerJS and test-runner versions used at publication. It is not a claim that PatchProof has completed a benchmark.

## Tests can pass without proving much

A green test run is useful: it tells you that the tests you executed did not fail against the current program. Line coverage adds another signal by showing which lines ran. But execution is not the same as detection. A test can execute a comparison, a branch or a return statement without asserting the behavior that matters.

Imagine a function that applies a discount only when an order exceeds a threshold. A test might call the function and assert that it returns a number. The line can be covered while the test would still pass if the threshold comparison changed. The missing piece is an assertion that would notice the behavior change.

Mutation testing asks a practical question: **when we make a small, controlled change to the program, do the tests notice?**

## What is a mutant?

A mutation-testing tool creates a small variation of the code—such as changing a comparison operator, removing a statement or altering a boolean expression—and reruns the test suite. If the tests fail in a way attributable to that mutation, the mutant is considered killed. If the tests still pass, it survived.

A simplified example:

```ts
export function isEligible(total: number): boolean {
  return total >= 100;
}
```

A mutation engine might change `>=` to `>`. A test for exactly `100` should distinguish the original behavior from the mutated version. If no test covers that boundary, the mutant may survive.

This example is illustrative. Actual mutation operators, supported syntax and classifications depend on the engine and version.

## Mutation testing and line coverage are different signals

Line coverage answers: “Did the test execute this line?” Mutation testing asks: “Did the test suite detect this selected change?” Neither answers: “Is the application correct?”

A high mutation score is not a proof of correctness. The tool may not generate a mutant representing the actual defect. Some mutants are equivalent to the original behavior for all reachable inputs. Some time out or fail to compile. Tests can be nondeterministic. A score must therefore be shown with its denominator and exclusions, not presented as a universal quality grade.

## Getting started with StrykerJS

StrykerJS is an established mutation-testing framework for JavaScript and TypeScript. Begin with its official installation and runner-specific documentation. Check that the StrykerJS version, Node version, TypeScript compiler and test-runner plugin are compatible with your repository. Configure a small target scope first; mutation testing can be expensive when run across an entire monorepo.

A responsible first experiment:

1. Choose one small TypeScript module with a deterministic unit test suite.
2. Run the baseline tests and record the exact command and duration.
3. Configure mutation testing for that module only.
4. Inspect several killed and surviving mutants manually.
5. Check whether survivors indicate missing assertions, irrelevant mutations or equivalent behavior.
6. Record runtime and reproducibility before adding the job to every pull request.

Do not copy a config from a different project and assume it is correct. Use the current official documentation for your test runner and validate it with a fixture.

## How to use mutation testing in CI

A common pattern is to run a quick, bounded mutation pass on changed code during pull-request review and a deeper pass on a schedule or before a release. The pull-request job should have a clear time budget, cancellation behavior, and a transparent report when the budget is exceeded.

The report should include:

- commit SHAs and exact files evaluated;
- baseline test status;
- mutation engine and test-runner versions;
- generated, killed, survived, timeout, compile-error, ignored and not-run counts;
- the exact score formula and denominator;
- run duration and configured limits;
- excluded files and reasons;
- a statement of what the run did not evaluate.

A timeout or compile error is not a successful kill. A baseline test failure is not a mutation score. A docs-only PR should not receive a meaningless zero.

## What about AI-generated tests?

AI coding assistants can draft tests quickly, but a generated test can reproduce the implementation's assumptions, use the wrong API, or pass while asserting very little. Treat a model-generated test as a patch proposal, not as evidence of quality.

A defensible workflow is:

1. Generate a test candidate from the changed function and relevant existing tests.
2. Validate the patch against repository rules and allowed paths.
3. Run formatting, type checking and the baseline test suite.
4. Evaluate selected mutations.
5. Show the proposed patch and surviving mutations to a human reviewer.

The model should not receive repository secrets, run arbitrary shell commands or commit directly. If code is sent to an external provider, disclose which provider receives it and what data controls apply.

## Common pitfalls

**Treating the score as a grade.** The score is scoped to selected mutants. Always show counts and exclusions.

**Ignoring equivalent mutants.** A mutation may not change observable behavior. Triage it explicitly and record why it was excluded.

**Running every mutation on every PR.** Large suites can make CI expensive. Start with changed modules and a time budget.

**Counting flaky failures as kills.** Require attributable, reproducible failure behavior.

**Hiding the denominator.** A percentage without counts can be misleading. Display `killed / valid evaluated` and separate inconclusive cases.

**Using the metric for employee ranking.** Mutation outcomes describe the configured test run, not an engineer's value.

## A practical interpretation checklist

Before acting on a low score, ask:

- Was the relevant code included?
- Did the baseline suite pass?
- Were the generated mutants valid and representative?
- Did survivors correspond to missing assertions or equivalent behavior?
- Did the run complete within the configured budget?
- Are the test runner and mutation engine versions recorded?

Before celebrating a high score, ask the same questions in reverse: did the tool evaluate enough meaningful behavior, or did it simply generate an easy set of mutations?

## Where PatchProof fits

PatchProof's proposed role is to make this evidence easier to inspect in pull requests. The open-source CLI and GitHub Action are intended to run in the customer's CI environment. An optional model adapter may suggest tests, but the report remains grounded in actual test and mutation execution. The product is a workflow layer, not a certification that code is bug-free.

## Frequently asked questions

### Is mutation testing better than code coverage?
They measure different things. Code coverage measures execution; mutation testing evaluates whether tests detect selected changes. Use both as partial signals.

### Does a 100% mutation score mean the code has no bugs?
No. It means the tests detected all mutants included in that particular evaluated denominator, subject to the engine's classifications and scope.

### Is mutation testing too slow for CI?
It can be. Scope changed files, cap mutation count, run deeper checks on a schedule and benchmark your repository before enforcing it on every PR.

### Can I use mutation testing with TypeScript?
Yes, StrykerJS provides JavaScript/TypeScript mutation-testing support. Confirm the current supported runner and version matrix in its official docs.

### Should AI-generated tests be merged automatically?
Not by default. Review the proposed diff, run it, and inspect mutation results before accepting it.

### What does a surviving mutant mean?
The test run did not detect that selected code mutation. It may reveal a missing assertion, an irrelevant/equivalent mutant, or a configuration issue; inspect it before drawing conclusions.

## Sources and further reading

- StrykerJS official documentation: https://stryker-mutator.io/docs/stryker-js/introduction/
- StrykerJS Node.js guide: https://stryker-mutator.io/docs/stryker-js/guides/nodejs/
- StrykerJS plugins: https://stryker-mutator.io/docs/stryker-js/plugins/
- Research preprint on LLM test generation under software evolution: https://arxiv.org/abs/2603.23443 (preprint; interpret cautiously).

**Internal links to add at publication:** Quickstart, GitHub Action, report glossary, security model, pricing. Do not publish fake customer case studies or unsourced performance figures.
