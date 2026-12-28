# Quality gates (2026-12-28)

| Check | Repo | Result | Notes |
|---|---|---|---|
| pnpm typecheck (tsc --noEmit) | backend | PASS | no errors |
| biome check src tests | backend | PASS | 261 files, no fixes |
| pnpm format:check | backend | PASS | 399 files |
| prisma validate (dummy DATABASE_URL) | backend | PASS | schema valid |
| vitest run tests/unit | backend | PASS | 6 files, 19 tests |
| npx tsc --noEmit | frontend | PASS | no errors |
| npm run lint (eslint) | frontend | PASS (0 errors) | 204 warnings, mostly in design-reference/source/*.mjs (unused vars, anonymous default export); `eslint src` clean |
| npm run ai:check | frontend | PASS | AGENTS.md 78 lines |
| unit tests | frontend | N/A | no test script |
| Secret scan (changed + untracked files) | both | PASS after fix | Only hit: production host name in docs/demo-readiness/functional-audit-and-fix-plan.md (untracked); redacted. No tokens/keys/connection strings; only `.env.example` tracked |
| Leftover console.log/debugger | both | PASS | only a CLI script docs/demo-readiness/update-progress.mjs (intentional output) |

Changed files: backend 25 modified + new modules (assistant, batch, insight, opening-balance, problem-report, scan, shop-return, stock-count, transfer, company-settings, platform-config, 2 migrations, 2 prisma schemas) untracked. Frontend 40 modified/deleted (2 demo files deleted) + untracked docs/demo-readiness, docs/qa, help/opening-balances services, ProductActiveDialog.tsx. Not run: build, integration tests, browser.
