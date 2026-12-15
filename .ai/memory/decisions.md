<!-- Append one line per lasting project decision: - YYYY-MM-DD | scope:<area> | <imperative decision> | why: <short reason> -->
- 2026-12-15 | scope:domain | Use English only and no language prefix; add any future prefix inside the single Link component and one `[lang]` route group | why: keep routes and navigation consistent
- 2026-12-15 | scope:design | Follow Airbnb design system with brand `#ff385c`; use theme tokens and no arbitrary values | why: keep UI consistent
- 2026-12-15 | scope:routing | Group routes as `(public)`, `(platform)` and `(company)/workspace/[companySlug]`; organize modules by business domain, not user role | why: supersede nested role routes; company slug selects a workspace but never authorizes access
- 2026-12-15 | scope:backend | Keep frontend and backend as separate repos; receive backend contracts through `backend-sync.md` | why: this repo does not own backend rules
- 2026-12-15 | scope:tooling | Use TanStack Query, ofetch, zod, the existing GenericForm pattern, shadcn UI and Tailwind 4 when their dependencies are added | why: these are the selected project patterns
- 2026-12-15 | scope:tenancy | Read active company and role from session, include both in query keys, and clear query cache on logout or company switch | why: prevent cross-tenant or cross-role data reuse
- 2026-12-15 | scope:tooling | Keep Next Cache Components and Partial Prefetching enabled and follow their app-shell caching model | why: both flags are active in `next.config.ts` and match installed Next 16 documentation
