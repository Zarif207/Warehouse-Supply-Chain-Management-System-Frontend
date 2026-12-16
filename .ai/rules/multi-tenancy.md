Purpose: Keep workspace selection separate from permission and isolate cached data.
Read when: Working with company slugs, session context, query keys, cache or access.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Workspace and tenant isolation

- The dynamic `companySlug` in `/workspace/[companySlug]` identifies which workspace route is requested. It is untrusted input and never grants access by itself.
- Resolve company membership, active company, role and warehouse access from the authenticated session and backend permissions; verify warehouse access on warehouse-scoped operations. Never infer membership from a URL slug or role label.
- The route skeleton intentionally has no auth guard. When added, route guards and filtered navigation are convenience checks; backend authorization remains the security boundary for every data read and mutation.
- A supplier account can serve several companies. In the supplier portal, scope data to the authenticated supplier account and the selected company, show each company's orders separately, and include both IDs in query keys.
- Include the authenticated active company ID and the user's role in every tenant-scoped TanStack Query key. Centralize keys in `src/configs/api_keys.ts`; never treat the URL slug as proof of tenant membership.
- Clear tenant query cache on logout and company switch. On switch, refresh route state and prevent records or prefetched data from the previous company from surviving.
- Clear tenant cache and persisted client state on logout or session expiration; clear the previous tenant before exposing the new workspace on a company switch.
- Never put server-rendered tenant data into full route prefetch. Server request data is per-request and never module-global. Do not use shared `use cache` for tenant data unless the cache key includes the authenticated company and role and its invalidation is defined.
