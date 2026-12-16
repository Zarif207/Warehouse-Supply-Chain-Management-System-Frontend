Purpose: Keep feature hooks close to their module and make state ownership clear.
Read when: Adding query, mutation, form or context state.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Hooks and state

- Keep server state in TanStack Query, transient interaction state local to the component, and shared client state in a provider only when multiple features need it. Do not mirror query data into local state.
- Keep a module's query and mutation hooks together in `services/<module>.service.hooks.ts`; service functions live beside them. Add short section comments so a growing file remains navigable. No global hooks folder.
- Query keys come from `src/configs/api_keys.ts`; options such as stale time, polling and refetch behavior reflect the data's freshness needs. Gate dependent queries until their inputs are ready. TanStack Query shares requests for the same key.
- Include active company and role in every tenant-scoped query key; see `multi-tenancy.md`. A server prefetch, if approved for a measured need, must use the identical client key and a positive stale time.
- Mutation hooks own payload preparation, invalidation and action success/error handling. Build payload/filter variables before calling mutate. Use pending state to disable repeat submission; do not watch a submitted flag in an effect. Server-rendered records require `router.refresh()` after a successful mutation.
- Form hooks live next to their form in the feature folder; they own form state, validation and submit behavior. Navigate directly to shared modal success/error pages when appropriate instead of bubbling result state through components.
- Context providers are wiring only. Put shared state/logic in a helper; small helper stays beside provider, data-heavy helper gets a sibling file. Derive values from query data during render, not via effect/state copies. Keep independent memos/effects separate.
- URL state is for shareable or refresh-persistent view state: filters, search, sort, tabs, date range and page. Transient drafts, modal state and hover stay local/provider state. Write related URL changes once, use replace for filter edits, update the control immediately, and reset pagination to page 1 when filters change. Keep previous query data while the new key loads.
- For infinite scroll, keep the cursor/page in the query lifecycle, append records without replacing loaded rows, and prevent duplicate next-page requests while one is pending. Reset cursor and accumulated pages on any filter/sort change. Include tenant and role context in the key.
- A component that only writes URL state should not subscribe to search params. Debounce search text before committing it to the URL/query; choose the debounce mechanism based on current skill guidance.
- For large data transformations, prefer maps/sets for repeated lookups, combine iterations, use immutable `toSorted()`, check lengths before expensive comparisons, and keep expensive work out of render when possible.

Source decisions retained: one skimmable hooks file per module; query behavior; mutation ownership; form hooks; context helpers; skill refinements; URL/provider state and pagination reset.
