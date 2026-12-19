# PatchProof Minimal TypeScript Fixture

This is a small, reproducible **fixture repository** with an intentional test gap for local benchmarking and demonstration. It is not a real customer repository or a benchmark claim.

## Intentional test gap

`src/pricing.ts` applies a discount when `amount >= 100`.
`src/pricing.test.ts` tests `amount = 50` and `amount = 200`, which achieves line coverage on both branches while leaving the `amount === 100` boundary untested—so mutating `>=` to `>` survives.
