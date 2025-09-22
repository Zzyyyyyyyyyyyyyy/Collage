# Repository Guidelines

This repository is currently minimal (README only). Use this guide to add code and documentation consistently so future work remains easy to build, test, and review.

## Project Structure & Module Organization

Proposed layout (create as needed):

```
/src       # application/library code
/tests     # unit/integration tests
/scripts   # dev/build helpers (sh/ps1)
/assets    # static files (images, fonts)
/docs      # docs, ADRs, design notes
```

Group modules by feature; keep files small and cohesive. Public APIs live under `src/<feature>/` with clear entry points (e.g., `index.*` or `__init__.py`).

## Build, Test, and Development Commands

Use stack-appropriate commands; common patterns:
- Node/TS: `npm ci`, `npm run dev`, `npm test`
- Python: `python -m venv .venv && . .venv/bin/activate` (or `Scripts\activate` on Windows), `pip install -r requirements.txt`, `pytest -q`
- Make (if added): `make setup`, `make test`, `make lint`

Place repeatable tasks in `scripts/` (mirrored `.sh` and `.ps1` where practical) and document entry points in `README.md`.

## Coding Style & Naming Conventions

- Formatting: adopt the language’s standard formatter (Prettier for JS/TS; Black for Python). Keep line length ≤ 100.
- Linting: ESLint (JS/TS) or Ruff/Flake8 (Python) if applicable. Fix or ignore with rationale.
- Naming: `kebab-case` for folders, `snake_case` for Python modules, `kebab-case` for JS/TS files, `PascalCase` for classes, `camelCase` for functions/vars, `UPPER_CASE` for constants.

## Testing Guidelines

- Put tests in `/tests` mirroring `src` structure.
- Naming: JS/TS `*.test.ts|js` or `*.spec.*`; Python `test_*.py`.
- Aim for ≥ 80% coverage when a coverage tool is configured. Keep tests fast, deterministic, and isolated.
- Run locally before opening a PR (e.g., `npm test` or `pytest`).

## Commit & Pull Request Guidelines

- Use Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`.
- PRs: clear description, linked issues (`Fixes #123`), steps to validate, and screenshots for UI changes. Keep PRs small and focused.
- Ensure CI passes and update docs/tests when behavior changes.

## Security & Configuration

- Never commit secrets. Use `.env` (gitignored) and provide `.env.example`.
- Store config in `config/` or environment variables; document required keys.

## Agent-Specific Instructions

- Follow this structure; prefer minimal diffs and keep changes scoped.
- Update or add tests with behavior changes.
- Avoid adding new tools unless necessary; reuse existing patterns.
- When uncertain, propose a short plan in the PR description.

