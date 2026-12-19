# Acceptance ledger

## Product decision gate
- 15–20 qualified buyer conversations documented.
- At least 5 pilot candidates and 3 repositories with explicit permission.
- Kill criteria reviewed by founder.

## CLI release gate
- Supported version matrix documented from actual CI runs.
- Baseline status and mutation result categories are independently correct.
- Denominator and excluded/inconclusive counts shown.
- Path traversal, symlink, prompt injection, secret and fork PR fixtures pass.
- JSON report schema versioned.
- 20-PR benchmark results disclose environment and methodology.

## SaaS launch gate (conditional)
- RLS cross-tenant tests pass.
- Backup/restore tested.
- Webhook signature and idempotency tests pass.
- Usage caps and entitlement checks are server-enforced.
- Dodo seller eligibility, payouts, fees, refund/dispute/tax contract terms reviewed.
- Legal/privacy/security review complete.
- Production deploy and DNS actions approved by owner.
