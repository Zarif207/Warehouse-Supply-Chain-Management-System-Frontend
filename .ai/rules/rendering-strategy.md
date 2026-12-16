Purpose: Choose page rendering deliberately without mixing Next caching models.
Read when: Creating pages or choosing static, dynamic, streaming or client data.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Rendering strategy

| Page | Default |
|---|---|
| Signed-in dashboard/list/detail/form | Static app shell, request-time session boundary, browser data through TanStack Query, route loading boundary |
| Signed-in page requiring first-HTML data | Measured request-time server child under Suspense, per-request client |
| Stable public page | Static rendering |
| Public content that changes periodically | Cache Components with an explicit cache lifetime/revalidation policy |
| Heavy client-only widget | Dynamic import when needed, with SSR disabled only when required |

- `cacheComponents: true` and `partialPrefetching: true` are already enabled in `next.config.ts`. Cache Components supplies the static shell and Partial Prerendering; request-bound session/data reads belong behind the smallest useful Suspense boundary. Do not describe this as a future migration or mix in legacy route-segment caching rules.
- Keep signed-in reads in browser hooks by default. If a measured need requires first-HTML data, stream it at request time, never block the full shell, and follow `api.md` for per-request client and query-key handoff.
- For server reads, parallelize independent calls, deduplicate repeated calls per request, pass only used fields, and keep request state out of module scope. See `api.md`.
- Default partial prefetch prepares the reusable app shell. Full URL-specific prefetch can include dynamic content; do not include tenant records and follow `multi-tenancy.md` for cache dimensions and clearing.
- Verify current Next docs for APIs and defaults when implementing. In this checkout, read `node_modules/next/dist/docs/app/api-reference/config/next-config-js/cacheComponents.md` and `partialPrefetching.md` before changing the active rendering model.

Source decisions retained: prerender stable public output; use explicit cache lifetimes for changing public data; use request-time Suspense streaming for personalized content; Cache Components/PPR are active; client-side signed-in data is the default.
