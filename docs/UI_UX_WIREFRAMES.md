# Website and product UI/UX wireframes

**Visual direction:** premium minimalist developer-tool aesthetic. White/off-white canvas, near-black typography, one restrained cobalt/indigo action color, quiet gray borders, generous whitespace, thin data visualizations and compact mono labels. No fake customer logos, fabricated metrics or generic “AI magic” visuals.

## Brand system (draft)

- Brand name: PatchProof (working title; clearance required).
- Positioning line: “Test your tests.”
- Hero: “Your tests pass. Would they catch the bug?”
- Voice: precise, calm, technically credible, transparent about limits.
- Typography: Inter or Geist Sans for UI; JetBrains Mono for code and metrics.
- Colors: page `#FAFAF9`, surface `#FFFFFF`, text `#171717`, muted `#737373`, border `#E5E5E5`, action `#4F46E5`, success `#15803D`, warning `#B45309`, danger `#B91C1C`. Re-test color contrast before use.
- Spacing: 4px base; page gutters 24px mobile / 48px desktop; content max width 1120px.
- Radius: 8px inputs, 12px cards, 16px larger panels.
- Motion: 120–180ms ease, reduced-motion aware; no animated background gimmicks.

## Information architecture

Public: Home, How It Works, Integrations, Pricing, Docs, Blog, Changelog, Security, About.
App (hosted later): Overview, Repositories, Runs, Policies, Team, Billing, Settings, Audit.
OSS docs: Quickstart, GitHub Action, local CLI, supported runners, mutation report glossary, security model, troubleshooting, contributing.

## Landing page wireframe

```text
┌────────────────────────────────────────────────────────────────────────┐
│ PATCHPROOF   How it works   Docs   Pricing   Blog    [GitHub] [Try it]  │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  TEST YOUR TESTS                                                      │
│  Your tests pass.                                                     │
│  Would they catch the bug?                                            │
│                                                                        │
│  Verify selected TypeScript regressions in your pull requests.        │
│  Run in your CI. Inspect every result. Keep control of your code.      │
│                                                                        │
│  [Try the GitHub Action]  [Read the methodology ↗]                    │
│                                                                        │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ PR #184 · verification report                                  │  │
│  │ Baseline tests     PASS                                         │  │
│  │ Selected mutants   42 evaluated · 31 killed · 7 survived        │  │
│  │                      4 inconclusive · 3 excluded (shown below)  │  │
│  │ [Open sample report]                                           │  │
│  │ Sample data from a fixture repository — not customer results.  │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│  Coverage shows execution. Mutation testing asks whether tests notice. │
│  [Diff-aware scope] [Actionable survivors] [Transparent caveats]       │
├────────────────────────────────────────────────────────────────────────┤
│  How it works: Connect CI → Run baseline → Evaluate mutations → Review │
├────────────────────────────────────────────────────────────────────────┤
│  Security & data flow | Pricing | Docs | Footer                         │
└────────────────────────────────────────────────────────────────────────┘
```

Use fixture-generated values only; label every mock/screenshot “sample data”. Do not imply a benchmark has already been completed.

## How-it-works page

Three horizontally aligned cards on desktop and stacked cards on mobile:
1. **Scope the change** — diff and project config determine the evaluated files.
2. **Run selected mutations** — mutate code in a disposable CI environment and run the tests.
3. **Inspect the evidence** — show killed, surviving, ignored and inconclusive cases.

A visible “What this does not prove” section should explain equivalent mutants, untested behavior and incomplete mutation operators.

## Pricing page wireframe

```text
Pricing that follows your workflow
Open-source CLI is free. Pay when your team needs shared controls and history.

[Community — Free]       [Team — $99/mo hypothesis]     [Growth — $299/mo hypothesis]
 Local CLI + Action       Shared policy/history           Org-level rules and audit
 BYOK model               Team workspaces                  More run budget
 Community support        Basic retention                 Longer retention/export
 [Install]                [Start trial]                   [Talk to us]

Enterprise: SSO / private deployment / custom retention / procurement support
Price shown as hypothesis until validated. Contact CTA only after buyer interviews.
```

Clearly explain whether CI runtime and model tokens are customer-paid. Never offer “unlimited AI” without metering and cost controls.

## Dashboard wireframe (hosted phase only)

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ PatchProof   workspace ▼       Search               Help       Avatar   │
├───────────────┬─────────────────────────────────────────────────────────┤
│ Overview      │  Overview                                               │
│ Repositories  │  [Active repos] [Runs this month] [Median duration]      │
│ Runs          │                                                         │
│ Policies      │  Recent verification runs                               │
│ Team          │  Repo / PR / Status / Evaluated / Runtime / Updated     │
│ Billing       │                                                         │
│ Settings      │  Most common surviving mutation categories              │
│               │  [table + text alternative]                              │
└───────────────┴─────────────────────────────────────────────────────────┘
```

Avoid a single “quality score” hero. Put denominator, date window, scope, and policy version next to every trend.

## Run-detail wireframe

- Header: repository, PR, commit SHAs, timestamp, policy version.
- Baseline section: pass/fail, command and duration.
- Scope section: changed files, included/excluded files and skip reasons.
- Mutation summary: counts and exact score formula.
- Findings table: file/line, operator, status, relevant test, reproduction command.
- AI suggestions: separate panel, opt-in flag, model/provider and patch preview.
- Caveats banner: “This report covers selected generated mutations only.”
- Buttons: copy reproduction command, download JSON, mark equivalent with required reason.

## Onboarding flow (hosted later)

1. Create account / OAuth.
2. Create workspace.
3. Explain metadata-only default and CI execution location.
4. Install GitHub App with visible requested permissions.
5. Select a repo and create a default policy.
6. Generate copy/paste workflow file.
7. Run a sample PR and explain the first report.
8. Invite team only after first successful report.

Do not ask for a payment card before the first useful run.

## Settings / billing / security

- Settings: API keys (masked, rotate/revoke), connected integrations, data retention, telemetry consent, account deletion.
- Billing: plan, usage limits, invoices/receipts from Dodo where available, payment status, cancel, support route.
- Security: data flows, subprocessors, permission inventory, vulnerability contact and incident notice.

## Component inventory and states

Buttons, badges/status chips, data tables, copy buttons, code blocks, report summary, mutation finding row, empty state, inline warning, modal, toast, pagination, filter bar, chart with text alternative.

Every data component requires loading, empty, error, permission-denied, partial/inconclusive and success states. Never treat missing results as zero.

## Responsive and accessibility requirements

- Desktop sidebar collapses to a drawer below tablet breakpoint.
- Tables become stacked row cards on narrow screens; preserve labels and sort context.
- Keyboard navigation and visible focus; semantic headings; proper labels; no hover-only actions.
- Text contrast WCAG 2.2 AA target; status uses text + icon, not color alone.
- Support zoom, reduced motion, screen readers, and copyable CLI output.
- Charts include text/table alternative and never use color as the only series discriminator.

## Conversion logic

Lead with the real question (“Would your tests catch the bug?”), show a transparent sample artifact, explain the safety/data model before asking for installation, and let a user try without creating an account. Do not use fake logos, testimonials, scarcity or benchmark percentages.
