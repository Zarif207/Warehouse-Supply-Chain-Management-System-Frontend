Purpose: Define the frontend data flow and API boundaries.
Read when: Adding API calls, services, client configuration or API types.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# API and data flow

```text
apiClient -> module.service.ts -> module.service.hooks.ts -> component -> HomeLayout -> page.tsx
```

- Keep API/cache keys in `src/configs/api_keys.ts`; validate environment values in `src/configs/env_config.ts`; keep server-only secrets in `env_config.server.ts` with `import "server-only"`. Never read `process.env` elsewhere or expose secrets with `NEXT_PUBLIC_`. Keep `.env.example` to variable names and safe sample values; never commit real credentials.
- Every tenant-scoped key/cache follows the company-and-role dimensions and clearing rules in `multi-tenancy.md`.
- One default `src/lib/apiClient.ts` uses `ofetch.create`, the validated base URL and shared request/error settings. The browser calls the relative `/api/v1` and `next.config.ts` rewrites it (and `/api/auth`) to `API_PROXY_TARGET`, so the Better Auth cookie is first-party and no token is handled by hand. Server reads use `createServerApiClient()` from `src/lib/apiClient.server.ts` (per request, forwards cookies). Do not log cookies or authorization headers.
- Keep all thin API functions for a module in `src/modules/<module>/services/<module>.service.ts`. Each calls only `apiClient`, declares return types above the function, and does not catch/reshape errors. Do not create one file per function.
- UI components call module hooks, never `fetch`, `apiClient` or an endpoint directly. Read hooks pass their cancellation signal to the service; the client sets a finite timeout.
- Retry only idempotent reads with a bounded policy; honor `Retry-After` for throttled reads. Never automatically retry a mutation unless the backend provides an idempotency contract and the request uses it.
- Keep global API types in `src/types/<module>/`; use backend-confirmed shapes and meaningful names. Use Zod at input and untrusted-response boundaries; TypeScript annotations alone do not validate network JSON. Examples are not contracts. Do not add global `src/api/` or `src/hooks/`, or barrels.
- Keep pagination, filters, search and sorting as typed service parameters and query-key inputs. Serialize shareable view state in the URL; reset the page/cursor when filters or sort change. Follow the backend's confirmed page or cursor contract.
- If mocks are needed, substitute them at the module service boundary with the same confirmed types. Keep mock use explicit and development-only; never fall back to mock data in production.
- Browser reads through module hooks and TanStack Query are the default, especially for signed-in pages. Do not fetch the same endpoint on server and client. Home layouts do not await reads.
- Exception: when first HTML must contain measured/SEO data, put server reads in an async child under Suspense, start independent calls together, deduplicate repeated calls per request, pass only used serializable fields, and use the same query key as the client. Create a server client per request with request cookies; never keep request data in module state. Failed reads must not cache `undefined`.
- Do not use Server Actions for reads. Authenticate every Server Action if one is later chosen for a mutation. API errors and response bodies pass through unchanged; components may derive their own display values.
- Backend responses use `{ success, statusCode, code, message, requestId, data, meta? }`; the client returns `{ data, meta, requestId }` and throws `ApiError` (`src/lib/apiError.ts`) for failures. Money is a decimal string: use `src/lib/money.ts`, never float math.
- Mocks: when `NEXT_PUBLIC_API_MOCKS=on` (development only, always off in production), a service calls `loadMock("<file>")` from `src/lib/mockAdapter.ts` instead of `apiClient`. Never use it as a fallback for a failed request.

Source decisions retained: central config; one client; thin per-module services; module types; no global API/hooks or barrels; browser reads and server exception; no response/error transformer.
