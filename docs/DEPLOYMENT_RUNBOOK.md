# Deployment and operations runbook

## MVP deployment

The CLI/Action is distributed through GitHub releases and the GitHub Action. No SaaS backend or domain is required. Publish signed/versioned artifacts where feasible and pin the Action by commit SHA in examples.

## Hosted deployment (conditional)

1. Create dev/staging/prod environments separately.
2. Choose Hostinger Node-capable hosting or VPS only after validating exact plan runtime, memory/CPU, persistent process, Docker support, storage, backup, region, egress and security controls. Alternative container platforms are acceptable if Hostinger is unsuitable.
3. Keep mutation/test execution in customer CI. Never run arbitrary repository code in the public dashboard process.
4. Use Supabase Postgres/Auth with RLS and migration review. Enable backup tier appropriate for production; export and test restore independently.
5. Deploy web/API through GitHub Actions with immutable image/artifact and environment-scoped secrets.
6. Configure domain/HTTPS only after human approval; verify DNS records and rollback plan.
7. Enable health checks, error monitoring, structured logs and usage alerts before inviting customers.

## Release checklist

- [ ] CI green: lint, typecheck, unit/integration/e2e where relevant, build.
- [ ] Dependency and security scan reviewed.
- [ ] Database migration backward compatibility tested (hosted only).
- [ ] Backup exists and restore tested.
- [ ] Webhooks verified/idempotent (billing only).
- [ ] Usage and cost caps configured.
- [ ] Privacy/data flow/retention docs current.
- [ ] Release notes and rollback artifact ready.
- [ ] Human approval recorded for production deploy and DNS change.

## Incident checklist

1. Classify severity and identify impacted service/customers.
2. Stop unsafe jobs / revoke exposed tokens if needed.
3. Preserve relevant logs and identify blast radius.
4. Apply known rollback or mitigation.
5. Communicate only verified facts and timelines.
6. Check data integrity and billing entitlements.
7. Complete root-cause analysis and tests that prevent recurrence.

## Backup and recovery

For hosted Postgres, configure plan-appropriate automated backups, independent export, encryption, retention, restricted access and a restore drill. Record actual backup timestamps and restore time. Do not state an RPO/RTO until proven. Free database tiers may have no automated backups or limited retention; do not use them as the sole production backup plan.
