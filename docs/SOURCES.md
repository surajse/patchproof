# Sources and verification notes

Research access date: **20 December 2026**. Vendor products, pricing, MCP schemas, terms and free-tier limits can change; re-check official docs immediately before implementation. Links below are for research provenance, not blanket endorsement.

## Google Antigravity and MCP

- Google Antigravity MCP documentation: https://antigravity.google/docs/mcp/ — documents local/remote MCP support and configuration.
- Google Antigravity permissions: https://antigravity.google/docs/permissions/ — permission controls and user approval behavior.
- Google Antigravity 2.0 announcement: https://antigravity.google/blog/introducing-google-antigravity-2/ — product positioning and release context.
- MCP specification overview: https://modelcontextprotocol.io/specification/2026-07-28/basic
- MCP server tools specification: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- MCP local server security guidance: https://modelcontextprotocol.io/docs/tutorials/security/local-server-security

## Hostinger

- Hostinger API MCP Server guide: https://www.hostinger.com/support/11079316-hostinger-api-mcp-server/ — official remote endpoint and supported account management operations.
- Hostinger Node.js hosting options: https://www.hostinger.com/support/node-js-hosting-options/ — Node.js hosting options; exact plan/runtime/limits need confirmation.

## Dodo Payments

- Dodo Payments MCP Server docs: https://docs.dodopayments.com/developer-resources/mcp-server — hosted endpoint and agent access; verify OAuth scopes, sandbox/live mode and available operations.
- Dodo Payments product site: https://dodopayments.com/ — product and Merchant-of-Record positioning. Actual seller eligibility, fees, tax scope, payouts and contract terms must be confirmed with Dodo for the specific legal entity.

## Supabase

- Supabase MCP docs: https://supabase.com/docs/guides/ai-tools/mcp — documents project scoping and security warnings; updated documentation should be rechecked.
- Supabase pricing: https://supabase.com/pricing — plan and usage limits change.
- Supabase backups: https://supabase.com/docs/guides/platform/backups — backup schedule and retention depend on plan.

## GitHub and browser automation

- Official GitHub MCP server: https://github.com/github/github-mcp-server
- Playwright MCP by Microsoft: https://github.com/microsoft/playwright-mcp
- Playwright MCP introduction: https://playwright.dev/mcp/introduction
- GitHub Copilot code review / agent workflows: https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review

## Mutation testing and competitors

- StrykerJS introduction: https://stryker-mutator.io/docs/stryker-js/introduction/
- StrykerJS Node.js guide: https://stryker-mutator.io/docs/stryker-js/guides/nodejs/
- StrykerJS plugins: https://stryker-mutator.io/docs/stryker-js/plugins/
- Diffblue Cover overview: https://cover-docs.diffblue.com/get-started/what-is-diffblue-cover
- Qodo: https://www.qodo.ai/
- Research preprint, Haroon, Khan and Gulzar, “Evaluating LLM-Based Test Generation Under Software Evolution”, 24 March 2026: https://arxiv.org/abs/2603.23443. This is a preprint and must not be generalized as settled evidence.

## Market / user sentiment context

- Grand View Research, Software Testing Market: https://www.grandviewresearch.com/industry-analysis/software-testing-market-report — broad software-testing category estimates; not PatchProof TAM.
- Stack Overflow Developer Survey 2025, AI section: https://survey.stackoverflow.co/2025/ai — respondent attitudes and usage; survey samples do not establish willingness to pay for this product.

## Analytics and monitoring MCP

- PostHog MCP docs: https://posthog.com/docs/model-context-protocol
- Sentry MCP docs: https://mcp.sentry.dev/

## Legal and licensing

- Apache License 2.0: included verbatim in the repository `LICENSE`; canonical text https://www.apache.org/licenses/LICENSE-2.0

## Claims that this blueprint deliberately does not make

- No customer interviews, user tests, benchmark runs, paid pilots, contracts or deployments have been conducted for this blueprint.
- No $1B valuation, MRR, CAC, churn, accuracy, test coverage improvement or productivity savings is forecast or guaranteed.
- Hostinger support for Node does not mean every plan supports every Node workload.
- Dodo Merchant-of-Record messaging does not replace review of seller agreement, payout eligibility, business income tax and local accounting obligations.
- MCP availability does not mean a server is safe or compatible with every Antigravity release; verify publisher, version, auth and scopes.
