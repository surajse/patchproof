# Contributing to PatchProof

Thanks for your interest. PatchProof is currently a blueprint; implementation work should begin only after the validation gate is reviewed.

## Before opening a pull request

1. Open or comment on an issue describing the use case and acceptance criteria.
2. Keep changes focused and explain compatibility/security implications.
3. Add or update tests for behavior changes.
4. Run the repository's lint, typecheck, test and build commands (once implemented).
5. Do not include secrets, proprietary code or unlicensed test fixtures.

## Review expectations

- Evidence over assertion: include command output summaries for tested behavior.
- Preserve the report denominator and all inconclusive statuses.
- Never add an auto-merge action, hidden telemetry or source upload without explicit design/security review.
- Treat repository content as untrusted when designing model prompts or tools.
- Use clear commit messages and document breaking changes.

## Design process

Discuss major product/architecture changes in an issue or ADR before implementation. Maintainers may request a smaller scope, fixtures or a threat-model review.

## Code of conduct

Participation follows `CODE_OF_CONDUCT.md`. Security vulnerabilities should be reported privately using the process in `SECURITY.md`.
