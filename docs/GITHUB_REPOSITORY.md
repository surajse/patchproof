# GitHub repository and open-source governance

## Repository

- Suggested slug: `patchproof` (availability unchecked).
- License: Apache-2.0.
- Release: semantic versioning; protect `main`; signed/tagged releases when feasible.
- Contributions: Contributor Covenant; clear maintainership, security reporting and review process.

## Why Apache-2.0

Apache-2.0 permits commercial reuse and includes an express patent grant/termination framework. MIT is shorter and simple but does not provide the same explicit patent grant language. AGPL-3.0 adds network-copyleft obligations that may discourage some integrations and complicate an open-core hosted model. Apache-2.0 does not stop a competitor from hosting the code. If a future commercial license or dual licensing is considered, use legal counsel and review contributor copyright/CLA terms before accepting contributions.

## Suggested production tree

```text
patchproof/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── CHANGELOG.md
├── .env.example
├── .gitignore
├── .editorconfig
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── packages/
│   ├── core/
│   ├── cli/
│   ├── providers/
│   └── reporters/
├── actions/patchproof/
├── apps/web/                  # deferred until validated
├── evals/fixtures/
├── examples/typescript-app/
├── docs/
│   ├── PRD.md
│   ├── TRD.md
│   ├── ARCHITECTURE.md
│   ├── BUILD_STATE.md
│   ├── ROADMAP.md
│   ├── DECISIONS.md
│   ├── BUGS.md
│   └── ACCEPTANCE.md
├── .agents/
│   ├── AGENTS.md
│   └── mcp_config.example.json
└── .github/
    ├── ISSUE_TEMPLATE/
    ├── PULL_REQUEST_TEMPLATE.md
    ├── CODEOWNERS
    ├── dependabot.yml
    └── workflows/ci.yml
```

## README must contain

What it does, explicit limitations, 5-minute quickstart, CI example, supported Node/test-runner matrix, report sample, data-flow/security explanation, configuration reference, license, contributing/security links and release status. Use “not a bug-free guarantee” near the report section.

## Governance files

- `CONTRIBUTING.md`: dev setup, lint/test/build, branch/PR format, design discussion, review policy.
- `CODE_OF_CONDUCT.md`: Contributor Covenant version with maintainers and reporting email verified before publication.
- `SECURITY.md`: supported versions, private vulnerability reporting route (do not invent an email), disclosure policy and response goals.
- `CODEOWNERS`: assign only real maintainers; do not invent people.
- `CHANGELOG.md`: human-readable changes by release.
- Issue templates: bug report with version, repro, redacted logs; feature request with use case and acceptance.
- PR template: scope, tests, screenshots if UI, security/data-flow impact, breaking changes.
- Dependabot: update npm and GitHub Actions; review lockfile changes.
- CI: typecheck, lint, tests, build, license/security scan; no deployment from untrusted PRs.

## Secrets and supply chain

Use GitHub secret scanning and push protection where available, CodeQL or equivalent scanning, dependency alerts, pinned Actions, lockfile, release provenance/signing when practical, and no `.env` or API keys in repo. Never put real test provider secrets in example workflow.

## Monetization compatible with OSS

Apache-licensed CLI + Action remain accessible. Hosted service may be commercial. Clearly disclose what is open source versus hosted-only. Don't present source-available restrictions as open source. Avoid collecting customer source just to create a lock-in moat.
