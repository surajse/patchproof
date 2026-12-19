# Risks, assumptions and kill criteria

## Principal risks

| Risk | Likelihood / impact | Mitigation | Early warning |
|---|---|---|---|
| Product not valued | High / critical | Interview before build; paid pilots | “Interesting” but no install/payment |
| Mutation runtime too high | Medium-high / high | Changed-file scope, budgets, caching | CI job routinely times out |
| Mutation score misunderstood | Medium / high | Clear explanation and report UX | Reviewers ignore or misread results |
| Equivalent/noisy mutants | Medium / high | Triage, stable denominator, exclusions | High “not actionable” reports |
| Incumbent bundles feature | Medium / high | Narrow workflow, OSS integrations, fast iteration | Users say existing tool is enough |
| Source-code privacy concern | High / high | Customer CI, BYOK, metadata-only SaaS | Security review blocks install |
| Agent hallucination | Medium / high | Schema, patch review, deterministic tests | Invented APIs or irrelevant tests |
| CI security vulnerability | Medium / critical | Fork-safe workflows, sandbox, least privilege | Secrets visible in PR workflow |
| Cost overrun | Medium / high | BYOK, quotas, caps, no unlimited use | p90 workload unprofitable |
| Solo-founder overload | High / high | Narrow MVP and support promises | Many integrations, low usage |

## Kill criteria

Stop/pivot if any of the following are true after the stated validation effort:
- Fewer than 5 of 20 qualified interviews identify recent, material test-effectiveness pain.
- Fewer than 3 teams agree to pilot after reviewing a working prototype.
- No team is willing to pay for a defined hosted workflow after a successful pilot.
- Mutation results are mostly considered noisy or confusing after two report-UX iterations.
- Added CI runtime exceeds the budget most target teams will accept and cannot be scoped adequately.
- Security requirements cannot be met within a solo-founder budget.

## Assumptions that must not become marketing claims

- “Teams save 10 hours/month.”
- “AI catches more bugs than humans.”
- “99% accuracy” or “99% uptime.”
- “No code leaves your environment” when optional model provider is configured.
- “Dodo handles all taxes.”
- “Hostinger cannot run Node.”
- “No competitors exist.”
- “Mutation score proves correctness.”

Each requires specific evidence, exact conditions and current vendor/legal verification.
