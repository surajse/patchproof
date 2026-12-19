# Accepted project decisions

See `DECISION_LOG.md` for product-level reasoning. Initial decisions to carry into implementation:

- Use a TypeScript-first modular workspace.
- CLI + GitHub Action before hosted dashboard.
- Use StrykerJS as the mutation engine rather than inventing one.
- Test effectiveness reporting is the core; AI-generated test suggestions are optional.
- BYOK for model usage at first.
- Apache-2.0 for public core, subject to legal review.
- No automatic merge, no source-code upload to SaaS by default, no unlimited AI usage.
- Keep all scores scoped, denominator-visible and explicit about inconclusive cases.
- MCP connections are least-privilege and approval-gated.
- **20 December 2026:** Proceed with Phase 1 CLI foundation (`PP-010`+) in parallel with Phase 0 validation (`PP-001`–`PP-005`). Risk acknowledged: buyer pain and willingness to pay remain unvalidated (`PP-OPEN-002`). Do not start Phase 4 hosted SaaS without validated paid demand.
