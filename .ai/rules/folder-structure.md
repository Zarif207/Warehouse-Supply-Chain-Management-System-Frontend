Purpose: Keep route files thin and organize implementation by business domain.
Read when: Creating, moving or grouping routes, modules or components.
Precedence: The Vercel skill wins over a conflicting pattern; finish the task and red-flag the conflict.

# Folder structure

```text
src/
  app/                         route files and route layouts only
    (public)/                  public shell and public pages
    (platform)/platform/       platform area
    (company)/workspace/[companySlug]/ company workspace routes
  modules/
    public/{layout,ui,data,landing,pricing,auth/{login,register-company}}/
    platform/{dashboard,companies,plans}/
    company/{dashboard,employees,warehouses,products,suppliers,customers,purchase-orders,
      receiving/{quality-inspection,putaway},inventory,sales-orders,fulfillment/{picking,packing,dispatch},
      transfers,stock-adjustments,tasks,alerts,reports,ai-assistant,settings}/
    shared/{brand,loading,feedback,layout,status}/
```

- Planned PRD routes (see `routing.md`) get modules by the same domain names when their feature starts, for example `company/batches`, `company/returns`, `company/invoices`, `company/payments`, and a top-level `supplier-portal/` beside `company/` for the `(portal)` routes.
- `app/` handles routing and route layouts. Every `page.tsx` is a thin route placeholder; feature UI and behavior belong in `modules/`. Route groups and dynamic slugs do not change module ownership.
- Organize modules by business domain, never by user role. `companySlug` identifies a workspace path, not authorization.
- Add module internals only when a feature needs them. Then use `<Page>HomeLayout.tsx`, `sections/`, `services/`, and `provider/` to keep related code together. Keep small related components vertically grouped in one file; split only for reuse or distinct complexity.
- Share cross-domain UI in `modules/shared/`. Do not add empty providers, hooks, services, or boilerplate preemptively.
- Global locations remain `src/configs/`, `src/lib/`, `src/types/<module>/`, `src/schemas/<module>/`, `src/components/ui/`, `src/components/reusable-components/`, and `src/components/navigation/`. Import directly from files with `@/`; do not add barrels.
- Give each business domain one canonical module. Route files import that module's home layout; feature modules do not reach into sibling module internals. Promote genuinely cross-domain behavior to `modules/shared/`, which must not depend on a domain module. Base UI primitives stay in `components/ui/`.
- Use kebab-case for module and feature folders, PascalCase for React component files and exports, and the established `<Page>HomeLayout.tsx`, `<module>.service.ts`, and `<module>.service.hooks.ts` names. Keep Next.js route filenames as required by the framework. Do not create role-named copies of a domain module.

Source decisions retained: routes only in app; module mirrors domain route; section file/folder; family and breadcrumb; one versus many files; global versus module scope; providers only when needed; no barrels. Role-based module folders are superseded by this project's business-domain structure.
