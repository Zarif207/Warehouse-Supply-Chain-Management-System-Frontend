# Architecture rules index

| File | Purpose | Read when |
|---|---|---|
| `.ai/rules/api.md` | API client, services, contracts, retries, pagination and environment access | adding API/data flow |
| `.ai/rules/design-system.md` | Theme, tokens and component styling | changing UI or reusable components |
| `.ai/rules/error-handling.md` | HTTP status behavior, boundaries, forms, validation and safe diagnostics | handling failures or input |
| `.ai/rules/folder-structure.md` | Route-only app tree, module boundaries, naming and component placement | creating or moving files |
| `.ai/rules/hooks.md` | Query, mutation, form and context hooks; state | adding hooks or state |
| `.ai/rules/jsx.md` | Screen composition, props, JSX and loading boundaries | writing components/screens |
| `.ai/rules/multi-tenancy.md` | Tenant/role isolation and tenant-aware cache | caching, prefetch or tenant context |
| `.ai/rules/navigation.md` | Link, prefetch, loading and route transitions | navigation work |
| `.ai/rules/rendering-strategy.md` | Static, dynamic, streaming and client rendering | choosing page rendering |
| `.ai/rules/routing.md` | Group tree, authentication guards and current URL map | adding routes or guards |
| `.ai/rules/vercel-best-practices.md` | Skill precedence and refresh procedure | React/Next decisions |
| `.ai/rules/working-agreement.md` | Finish work, environment/tooling expectations, quality gates and sync rules | every code or architecture task |
| `docs/design/README.md` | Approved screen designs: layout, section order, labels, copy and the artboard-to-route map | building or changing a screen |

## Sync map
When a fact changes, update its home file and every file that links to it, in the same change. Tenant/cache isolation lives in `.ai/rules/multi-tenancy.md`; route and guard ownership lives in `.ai/rules/routing.md`; screen and props shape lives in `.ai/rules/jsx.md`; file placement lives in `.ai/rules/folder-structure.md`; screen layout, section order, labels and copy live in `docs/design/README.md`; the mandatory reusable components live in the `AGENTS.md` table, and `openspec/config.yaml` points to it.
