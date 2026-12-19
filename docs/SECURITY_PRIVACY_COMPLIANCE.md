# Security, privacy and compliance blueprint

## Security principles

- Least privilege; fail closed on unknown paths/configuration.
- Customer-controlled CI execution by default.
- No production credentials in untrusted code jobs.
- Optional source-to-model processing is opt-in and disclosed.
- Treat repo content/model output/MCP output as untrusted data.
- Reports disclose uncertainty, scope and exclusions.

## Threat model

| Threat | Impact | Mitigation |
|---|---|---|
| Malicious pull request | Code execution, secret theft | No privileged fork secrets; ephemeral sandbox; minimum permissions |
| Prompt injection in source | Agent misuse or secret exfiltration | Content treated as data; no unrestricted tool calls; schema/path allowlists |
| Path traversal / symlink | File overwrite outside checkout | Canonical path checks; allowed-root enforcement; symlink rejection |
| Malicious dependency | Runner compromise | Lockfile, pinning, restricted permissions/network, dependency review |
| Model output attack | Unsafe code/commands | Patch-only response; no command execution; inspect and test |
| Token/API key leak | Account compromise | Secret manager, rotation, redaction, push protection |
| Tenant isolation failure (hosted phase) | Cross-customer data leak | Supabase RLS, authorization checks, tests across tenant contexts |
| Webhook spoof/replay | Fraudulent billing/entitlements | Signature verification, event ID, timestamp and idempotency |
| MCP compromise | Unauthorized resource changes | Trusted providers, narrow scopes, read-only first, approval gates |

## Data map

MVP local/CI: Git diff and source files are read inside runner; test/mutation subprocesses run inside runner; PR comment/report contains limited metadata. Optional AI suggestion sends only selected code/test context to configured provider. Do not send source unless user has opted in. Telemetry is off by default and must exclude code, prompts, secrets and full paths that identify customers.

Hosted phase: store workspace, repo reference, commit SHAs, policy, run metadata, findings and usage. Source code storage is off by default. Report retention and account deletion must be explicit. Document subprocessors and provider data controls.

## Privacy and legal review

Before public SaaS launch, obtain legal/accounting advice for applicable jurisdictions and create terms of service, privacy notice, acceptable-use policy, DPA where needed, subprocessor list, retention/deletion process and security contact. Do not claim GDPR/CCPA compliance or SOC 2 certification merely because controls are planned. Determine obligations based on actual business entity, customer geography, data flows and role.

Dodo's Merchant-of-Record arrangement may cover specified transaction taxes under its contract; it does not automatically settle the seller's income tax, bookkeeping or all local obligations.

## Operational controls

- Access reviews for GitHub, Supabase, Hostinger, Dodo, Sentry and PostHog.
- Separate development/staging/production accounts and credentials.
- Rotate secrets on personnel/vendor changes and after suspected compromise.
- Audit privileged actions; no live deployment, payment/refund or DNS change without human approval.
- Test backups and restore; define RPO/RTO after understanding customer expectations.
- Incident response: contain, preserve evidence, assess scope, rotate credentials, notify as legally required, document postmortem.
