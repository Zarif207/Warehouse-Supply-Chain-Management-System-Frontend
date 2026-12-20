## Why

Every page reads hard-coded `*.demo.ts` data and the only network code is the starter `src/lib/api.ts`, which ignores the backend envelope, cookies and errors. The backend (NestJS, `/api/v1`, Better Auth cookies) has fixed its response rules, so the frontend needs one shared client and one way to switch a page from mock data to the real API before any feature can be connected.

## What Changes

- Add a same-origin proxy (backend open question Q14, recommended option): `next.config.ts` rewrites `/api/v1/:path*` and `/api/auth/:path*` to the backend origin, so the browser only talks to the frontend origin and the Better Auth cookie stays first-party.
- Add `src/configs/env_config.server.ts` (`import "server-only"`) that validates `API_PROXY_TARGET` (default `http://localhost:5000`, used by the rewrite and by server-side reads), and `src/configs/env_config.ts` that validates `NEXT_PUBLIC_API_MOCKS` (`on`/`off`, forced `off` in production builds). `NEXT_PUBLIC_API_URL` is removed.
- Add `src/lib/apiClient.ts` (ofetch) with the relative base `/api/v1` in the browser (absolute `API_PROXY_TARGET` plus forwarded request cookies on the server), `credentials: "same-origin"`, finite timeout, `Idempotency-Key` support and no manual token handling. Remove `src/lib/api.ts`.
- Add shared contract types in `src/types/api/`: success/failure envelope, offset meta, cursor meta, `TMoney` (decimal string), `TRef` (`{ id, name }`), error codes from `mock-data/api/errors/`.
- Add a mock adapter used only inside module services: when mocks are on, a service returns the matching `mock-data/api/*.json` file instead of calling the network.
- Add TanStack Query (`QueryClientProvider` in the company, platform and portal layouts) with keys in `src/configs/api_keys.ts` that include the active company and role.
- Add one error mapper: 401 -> login, 403 -> AccessDenied, 404 -> not found, 409 -> toast + refetch, 422 -> field errors from `issues`, 429 -> honour `Retry-After`.
- Add money and quantity helpers that format decimal strings without float math.

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: F05 (errors), F06 (responses), F09 (paging), F10 (auth). None is built yet; the mock adapter covers the gap.
- New dependencies: `ofetch`, `@tanstack/react-query`, `zod`.
- Files: `src/lib/api.ts` removed; new `src/lib/apiClient.ts`, `src/configs/*`, `src/types/api/*`, `src/lib/mockAdapter.ts`, `src/lib/money.ts`; `next.config.ts` gains the rewrites; `.env.example` replaces `NEXT_PUBLIC_API_URL` with `API_PROXY_TARGET` and gains `NEXT_PUBLIC_API_MOCKS`.
- Depends on Q14 staying on the rewrite option; if the team picks same-site custom domains instead, only the rewrite and the env names change.
- No page changes in this change. Every later `integrate-*` change depends on it.
