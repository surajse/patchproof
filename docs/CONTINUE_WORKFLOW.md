# “Continue” workflow — autonomous but bounded execution

## What happens when the founder types `continue`

The coding agent must decide and execute the next task. It must not respond only with a new prompt. The project state lives in the repository so a new conversation or context reset does not erase progress.

## Durable state files

| File | Responsibility |
|---|---|
| `docs/BUILD_STATE.md` | Completed/in-progress/blocked tasks, evidence and current branch |
| `docs/ROADMAP.md` | Ordered phases, task IDs and dependencies |
| `docs/DECISIONS.md` | Accepted architecture/product decisions and reversals |
| `docs/BUGS.md` | Known defects, severity, reproduction and owner/status |
| `docs/ACCEPTANCE.md` | Release gates and exact acceptance evidence |
| `docs/RESEARCH_LOG.md` | Customer/research evidence, date, source and confidence |
| `docs/CHANGELOG.md` | User-visible changes |

## Task state machine

`backlog → ready → in_progress → verifying → done`

Alternative terminal states: `blocked`, `deferred`, `rejected`. A task can move to `done` only with acceptance evidence. A task moves to `blocked` with an exact missing dependency and no fabricated completion.

## Task selection rules

Priority order:
1. Security/data-loss blocker.
2. Release-blocking bug.
3. Dependency-ready MVP requirement needed by a downstream task.
4. Validation experiment that reduces the largest uncertainty.
5. Quality/documentation task that unblocks users.
6. Nice-to-have feature.

Never start a task whose dependency is incomplete. Prefer one atomic task that can be verified in a single cycle. Do not combine multiple independent features just because context remains.

## Execution cycle

1. Inspect repo root, branch, `git status --short`, recent commits and all state docs.
2. Confirm no unexpected uncommitted user changes will be overwritten.
3. Select one task and show ID, objective, file scope, acceptance tests, risk and approvals.
4. Implement with smallest diff.
5. Review changes; check secrets, unsafe shell, path traversal, auth, RLS, webhook verification and permissions where relevant.
6. Run tests/lint/typecheck/build. Record exact commands and exit status.
7. Fix root causes and rerun checks. If unable, preserve failing output and mark blocked.
8. Update BUILD_STATE, ROADMAP, BUGS, DECISIONS and CHANGELOG as appropriate.
9. Do not push or deploy unless explicitly approved.
10. Pause with the next exact action: `continue`.

## Automatic approval vs human approval

**May proceed within the task:** local read/write under repository, tests, format, lint, typecheck, local build, branch-local commits if the project policy allows and working tree was clean.

**Requires explicit approval:** production deploy; DNS/domain change; production database migration/deletion; data export; live payment creation/refund/cancellation; changing Dodo products/prices; granting broad OAuth/MCP scopes; sending external email; adding a paid vendor; publishing a release; force push; deleting user files or changing licensing/CLA.

## Verification evidence template

```text
Task: PP-###
Status: done | blocked | deferred
Files changed:
Commands:
- `pnpm lint` — exit 0 — summary ...
- `pnpm test` — exit 0 — ...
- `pnpm typecheck` — exit 0 — ...
- `pnpm build` — exit 0 — ...
Security checks:
Known limitations:
Decision/bug updates:
Next task:
```

Only include commands actually run. “Tests pass” without commands and evidence is not accepted.

## Blocker behavior

If credentials are missing, vendor API is unavailable, requirements conflict, tests cannot run, or an action needs approval, stop the affected task. State the blocker, what was verified, what is safe to do next and the single decision needed. Continue with independent work only if it does not assume the blocked result.
