# Monetization and MRR model

## Business model

Open-source CLI and GitHub Action are the adoption wedge. The hosted product, once justified by pilots, sells team-level workflow and governance: shared policies, report history, organization controls, audit trails, export/retention, integrations and support. Avoid charging for a raw mutation score that users can calculate themselves.

## Packaging hypotheses (not validated prices)

| Plan | Hypothesis | Includes | Guardrails |
|---|---:|---|---|
| Community | Free | OSS CLI/Action, local reports, BYOK, public docs | Community support; user pays their own CI and model costs |
| Team | $99/month | Shared workspace, policy templates, report history, basic retention, team dashboard | Usage cap; limited repositories/runs pending cost data |
| Growth | $299/month | Organization policy management, longer history, audit exports, higher run allowance, team insights | Explicit run budget; model usage metered separately or BYOK |
| Enterprise | Negotiated annual | SSO, private deployment options, custom retention, security review, support/SLA if staffed | Only build after real procurement demand |

Do not publish these prices as facts. Test monthly prices with buyers and compare willingness-to-pay per repository vs per seat.

## Ways to earn money

1. SaaS subscriptions for team policies, historical reports and governance.
2. Usage-based verification credits or higher-run bundles, with transparent caps.
3. Enterprise annual agreements for SSO, audit, data retention and support.
4. Paid onboarding / test-quality audits, standardized to avoid a services trap.
5. Private deployment and support contracts if buyers require it.
6. Later integrations / policy packs, only if customers ask and maintainers can support them.

## Illustrative MRR scenarios

| Scenario | Paying customers | Average monthly revenue | MRR | ARR run rate |
|---|---:|---:|---:|---:|
| Early proof | 30 | $99 | $2,970 | $35,640 |
| Team adoption | 100 | $299 | $29,900 | $358,800 |
| Larger niche | 300 | $299 | $89,700 | $1,076,400 |

These are multiplication examples, not forecasts or expected growth paths. They exclude churn, discounts, taxes, payment fees, refunds, support, hosting, CI subsidy and customer acquisition cost.

## Unit-economics model

For each plan, measure:

`Contribution margin = subscription revenue – payment fees – model inference subsidy – hosted compute – storage/egress – variable support – refunds/chargebacks`.

Track per-workspace usage distribution (p50/p90/p99), not just average. Set fair-use caps and clear overage pricing. Prefer BYOK for the OSS product and meter model usage in hosted features.

## Acquisition and payback

- Organic OSS: track first-run activation, 4-week repository retention, referrals and support time.
- Direct outreach: track qualified meeting to pilot, pilot to paid and sales cycle.
- Partnerships: track activated paid teams, not introductions.
- CAC payback should be calculated from gross profit, not gross revenue.

Do not assume a $500 CAC or 10% churn from the prior draft; no observed cohort data exists.

## Dodo Payments integration design

Dodo is a candidate, not a confirmed choice. Before implementing live billing, verify current seller eligibility for the actual legal entity/country, supported payout method and currency, product restrictions, transaction fees, tax/merchant-of-record scope, refunds, disputes, chargebacks, subscriptions, usage billing, invoice requirements and contract terms.

Implementation pattern:
1. Keep a `BillingProvider` adapter in backend.
2. Use test mode first; create products/plans and test subscriptions.
3. Verify webhook signatures and event identity.
4. Store webhook event ID before processing; idempotency prevents duplicate entitlements.
5. Treat webhooks as a signal; periodically reconcile subscription state from provider API.
6. Maintain an internal entitlement ledger and map plan/usage limits to server-side authorization.
7. Handle renewal, failed payment, grace period, cancellation, refund, dispute, upgrade/downgrade and end-of-period access.
8. Never trust client-side plan fields; never expose provider secret keys.
9. Obtain legal/accounting advice on seller income tax and local obligations. Merchant-of-record services may handle transaction taxes only as specified by the signed agreement; they do not automatically remove all business tax duties.

## Revenue ethics

No fake “unlimited”, no automatic paid upgrade, no hidden overages, no dark patterns to cancel, and no use of customer source code for model improvement without explicit consent and contractual basis.
