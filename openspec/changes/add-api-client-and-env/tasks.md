> Groups 1 to 5 are history: they name endpoints of the draft contract and some do not exist in openapi.json. Group 6 corrects them.

## 1. Configuration

- [x] 1.1 Add `zod`, `ofetch` and `@tanstack/react-query` with exact versions
- [x] 1.2 Create `src/configs/env_config.server.ts` validating `API_PROXY_TARGET`, and `src/configs/env_config.ts` validating `NEXT_PUBLIC_API_MOCKS`; force mocks off when `NODE_ENV=production`
- [x] 1.3 Create `src/configs/api_keys.ts` with a key factory that takes company id and role
- [x] 1.4 In `.env.example` replace `NEXT_PUBLIC_API_URL` with `API_PROXY_TARGET=http://localhost:5000` and add `NEXT_PUBLIC_API_MOCKS=on`
- [x] 1.5 Add `rewrites()` in `next.config.ts` for `/api/v1/:path*` and `/api/auth/:path*` to `API_PROXY_TARGET` (read the Next 16 rewrites guide in `node_modules/next/dist/docs/` first)

## 2. Client and types

- [x] 2.1 Create `src/types/api/envelope.ts` (success, failure, offset meta, cursor meta, issues, details) with Zod schemas
- [x] 2.2 Create `src/types/api/common.ts` (`TMoney`, `TRef`, ISO date aliases, error code union from `mock-data/api/errors/`)
- [x] 2.3 Create `src/lib/apiClient.ts` with relative base `/api/v1` in the browser, `API_PROXY_TARGET` + forwarded cookies on the server, `credentials: "same-origin"`, 15 s timeout, `Idempotency-Key` option
- [x] 2.4 Delete `src/lib/api.ts` and its `HealthResponse` type once nothing imports it

## 3. Mocks and errors

- [x] 3.1 Create `src/lib/mockAdapter.ts` that loads a named `mock-data/api/*.json` file and applies page/limit to `data`
- [x] 3.2 Create `src/lib/apiError.ts` that turns a failure envelope into a typed error and maps 401/403/404/409/422/429
- [x] 3.3 Create `src/lib/money.ts` (format, add, compare decimal strings) with unit examples

## 4. Query provider

- [x] 4.1 Add a client `QueryProvider` and mount it in the company, platform and portal layouts
- [x] 4.2 Clear the query cache when the active company changes or the user logs out

## 5. Checks

- [x] 5.1 Record the envelope and mock switch in `.ai/memory/backend-sync.md` and update `.ai/rules/api.md` if needed
- [x] 5.2 Run `npm run lint`, `npm run build` and `npm run ai:check`

## 6. Contract alignment (2026-12-25)

- [x] 6.1 Remove the rewrite of `/api/auth/:path*` once every auth call uses `/api/v1/auth/*` (see `integrate-session-and-company`)
- [x] 6.2 Compare the error codes and envelope types with openapi.json and correct what differs
- [ ] 6.3 Run `npm run lint`, `npx tsc --noEmit` and `npm run build`
