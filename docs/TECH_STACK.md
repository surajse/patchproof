# Full tech-stack blueprint

## Free/open-source-first MVP

| Concern | Recommended choice | Cost posture / caveat |
|---|---|---|
| Language/runtime | TypeScript on a currently supported Node.js LTS | Free; pin exact runtime in CI |
| Workspace | pnpm | Free/open source |
| CLI | Commander or yargs | Free/open source |
| Validation | Zod | Free/open source |
| Static inspection | TypeScript compiler API / ts-morph | Free/open source |
| Mutation testing | StrykerJS | Free/open source; CI runtime is not free in practice |
| Product tests | Vitest | Free/open source |
| CI | GitHub Actions | Public OSS has generous free use; private minutes/storage have plan limits; check current GitHub billing |
| Repo automation | GitHub CLI/API and official GitHub MCP | API/MCP permissions should be minimum scoped |
| Model | Gemini API, BYOK first | API usage may be paid; free quotas can change; don't assume free at production scale |
| Documentation | Markdown + MkDocs Material or Docusaurus | Free/open source |
| Marketing site (later) | Next.js + Tailwind + shadcn/ui | Open-source packages; hosting/domain cost remains |
| Database (later) | Supabase Postgres/Auth | Free tier for development only; production backup/compute/egress limits matter |
| Hosting (later) | Hostinger Node-capable hosting / VPS, or another Docker host | Verify exact plan limits, region, runtime, backups and egress before purchase |
| Payments (later) | Dodo Payments if seller/country eligible | Fees, payouts, disputes, taxes and terms must be confirmed directly |
| Product analytics | PostHog or privacy-focused alternative | Start minimal, consent/retention aware; paid usage can accrue |
| Error monitoring | Sentry | Free tier limits can change; scrub PII/source |
| Browser testing | Playwright | Free/open source; not needed for CLI-only MVP |
| Email | Transactional provider selected after customer need | Free limits vary; do not send marketing without consent |

## Architecture recommendation

Build a pnpm monorepo with `packages/core`, `packages/cli`, `packages/providers`, `packages/reporters`, `actions/patchproof` and `evals/`. Add `apps/web` only after validated demand. Avoid NestJS/Express/API server in v0.1 because the CLI doesn't need one.

## Free tier reality

“Free stack” means no/low license cost, not zero production cost. Real costs include GitHub Actions minutes for private repositories, model inference, domain/DNS, hosting, email, database backups, monitoring, tax/accounting, payment fees, support and founder time. Track cost per completed repository run from the first pilot.

## Hostinger deployment decision

Hostinger documents Node.js hosting options and an official remote MCP endpoint. That means a static-only assumption is outdated. A small Next.js/API service may fit a supported Node plan, while VPS gives more runtime control. However, do not execute arbitrary customer repository tests on the public web/API host. Keep that execution isolated in customer CI or a separately sandboxed worker. Before choosing a Hostinger tier, verify Node version control, process model, persistent storage, worker/background limits, memory/CPU, SSH, region, backup/restore, Docker support and acceptable-use rules.

## Supabase production rules

Use a separate dev and production project. RLS on every workspace-scoped table, test cross-tenant reads/writes, keep service-role key server-only, scope OAuth and rotate secrets. Supabase warns MCP access can expose project data. Use only project-scoped, read-only MCP where possible. Do not assume free-tier backups meet production RPO/RTO; export and test restores.

## Upgrade paths

- Local JSON/Markdown report → Supabase Postgres metadata history.
- GitHub Actions → provider-neutral CLI outputs and later other CI integrations.
- BYOK only → hosted plan with capped credits/usage, not unlimited token subsidy.
- Hostinger single-node web/API → container platform/managed DB if reliability and load require it.
- Single process → managed queue only when asynchronous workload is proven.
