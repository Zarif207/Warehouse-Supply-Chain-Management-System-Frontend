# StockFlow Frontend Architecture Guide

Welcome to the StockFlow frontend. This guide describes the repository as it exists now and separates working code from architecture that is documented for future features.

## 1. Project overview

StockFlow is a warehouse and supply-chain management system. Its workflow is:

```text
Supplier → Purchase Order → Goods Receiving → Quality Inspection → Putaway
         → Inventory → Sales Order → Stock Reservation → Picking → Packing → Dispatch
```

Transfers, stock adjustments, alerts and reports support that workflow. The MVP roles are Platform Admin, Company Owner, Warehouse Manager, Warehouse Staff and Supplier. A sales representative (SR) is a staff member with the "Take sales orders" permission, not a separate role. Suppliers log in to their own portal; customers (shops) are business records and never log in. The fuller role and workflow brief lives in `.ai/domain.md`.

The business requirements live in `docs/PRD.md`: roles and permissions, stock rules, order statuses, and each feature's steps, rules and examples. `docs/brief.md` gives the earlier background; where the two differ, the PRD wins. The product name is not final, so StockFlow and Mojud both appear for now. PRD screens that have no page yet are listed under "Planned routes from the PRD" in `.ai/rules/routing.md`. Points still waiting for a team decision are under "Open conflicts" in `.ai/domain.md`.

The frontend is a Next.js App Router application using TypeScript, React and Tailwind. The Express backend is a separate project. The frontend renders pages and forms, gathers user input, calls backend services, and presents results. The backend remains responsible for authentication, authorization and business rules. A company name in a URL does not grant access to that company.

**Current implementation status:** the repository has starter landing-page components and route placeholders. The Login example renders the word “Login”; it does not authenticate anyone. Most domain routes and module directories are scaffolding, not finished product features.

## 2. Repository map

```text
AGENTS.md                         AI session router and project rules
CLAUDE.md                         one-line pointer to AGENTS.md
.ai/
  domain.md                       warehouse workflows and role brief
  PROJECT-CHOICES.md              Airbnb design choice and brand color
  rules/                           architecture guidance, read on demand
  memory/                          shared corrections and decisions
  reference/                       reusable UI and navigation copies
  skills/vercel-react-best-practices/ performance guidance, read on demand
docs/
  brief.md                         original project brief (background)
  PRD.md                           product requirements, the source of business rules
  team-onboarding/                 this guide
scripts/ai-check.mjs               dependency-free AI setup check
src/
  app/                             route files, layouts and global CSS
  components/                      current starter components
  lib/apiClient.ts                 shared ofetch client for /api/v1
  modules/                         domain feature directories
package.json                       scripts and declared dependencies
next.config.ts                     Next.js configuration
tsconfig.json                      strict TypeScript and @/* alias
eslint.config.mjs                  Next ESLint flat configuration
```

The current `src/` files are:

```text
src/app/
  layout.tsx                       root HTML/body, metadata and Figtree font
  globals.css                      Tailwind import and design tokens
  (public)/                        Home, pricing, login, register-company
  (platform)/platform/             dashboard, companies and plans
  (company)/workspace/[companySlug]/
    dashboard, employees, warehouses/[warehouseId], products, suppliers, customers,
    purchase-orders, receiving/quality-inspection, receiving/putaway, inventory,
    sales-orders, picking, packing, dispatch, transfers, stock-adjustments,
    my-tasks, alerts, reports, ai-assistant, settings
src/components/                     Hero.tsx, Logo.tsx, Navbar.tsx, RackView.tsx
src/lib/                            apiClient.ts, apiClient.server.ts, apiError.ts, mockAdapter.ts, money.ts
src/modules/
  public/auth/login/                the only module with example source files
  public/landing, public/pricing, public/auth/register-company/
  platform/dashboard, companies, plans/
  company/                          domain directories, tracked with .gitkeep files
  shared/                           empty shared-module placeholder
```

Some locations described by the rules do **not** exist yet: `src/configs/`, `src/types/`, `src/schemas/`, `src/components/ui/`, `src/components/navigation/` and `src/components/reusable-components/`. They are intended homes for future work, not current implementations. The reusable-component copies are under `.ai/reference/`; read their README before copying a piece into the app.

## 3. Routing architecture

Parentheses create route groups. They help organize routes and choose layouts, but do not appear in the URL. Square brackets mark dynamic path values.

| URL | Route |
|---|---|
| `/` | `src/app/(public)/page.tsx` |
| `/pricing`, `/login`, `/register-company` | matching pages under `(public)` |
| `/platform/dashboard`, `/platform/companies`, `/platform/plans` | pages under `(platform)/platform/` |
| `/workspace/acme/dashboard` | `(company)/workspace/[companySlug]/dashboard/page.tsx` |
| `/workspace/acme/warehouses/wh-17` | `(company)/workspace/[companySlug]/warehouses/[warehouseId]/page.tsx` |

`acme` and `wh-17` above are example values. The route folders are shared by all workspaces; `[companySlug]` and `[warehouseId]` capture values from the path. The slug selects a workspace route, but is not proof of membership or permission.

`src/app/layout.tsx` is the root layout. The public, platform and company-workspace layouts currently only return their `children`; they do not implement navigation, dashboards or access guards. Most route pages render a plain-text placeholder. The Login route is the exception: it delegates to the Login module. There are currently no `loading.tsx`, `error.tsx`, `not-found.tsx` or `global-error.tsx` files in the app tree.

## 4. Module architecture

The intended split is simple: `app/` decides **which URL is open**; `modules/` owns **what that feature does**. Modules are grouped by business domain, not by role.

The Login example shows the route-to-module boundary:

```text
src/app/(public)/login/page.tsx
  → src/modules/public/auth/login/LoginHomeLayout.tsx
      → sections/LoginSection.tsx
          → “Login”
```

`LoginHomeLayout` composes the section. `LoginSection` displays only text. `services/login.service.ts` and `services/login.service.hooks.ts` contain responsibility comments, not working API or hook code. `provider/` has only a `.gitkeep`. So this is a composition example, not a working login flow.

For a real feature, add only the layers it needs:

| Layer | Responsibility | Current status |
|---|---|---|
| `page.tsx` | Thin route entry; renders the module home layout | Routes exist; most render placeholders |
| `<Page>HomeLayout.tsx` | Composes a page’s sections and any needed providers | Present in Login only |
| `sections/` | Page areas and user-facing controls | Present in Login only |
| `services/<module>.service.ts` | Thin API functions for one module | Login file is comment-only |
| `services/<module>.service.hooks.ts` | Module query/mutation hooks | Login file is comment-only |
| `provider/` | Shared module state when multiple parts need it | Login folder is empty |
| `src/types/<module>/` | Backend-shaped types shared across modules | Not created yet |
| `src/schemas/<module>/` | Zod validation schemas | Not created yet |

Rules in `.ai/rules/folder-structure.md` and `.ai/rules/jsx.md` explain when to keep small related components together versus splitting a distinct or reused responsibility into a file. Avoid boilerplate providers, services and hooks until a feature actually needs them.

## 5. Mental model: request and response flow

**What runs today for Login:**

```text
browser opens /login → route page → LoginHomeLayout → LoginSection → “Login”
```

There is no user action, request or authentication result in that demo. For a future data-backed feature, the documented flow is:

```text
route page
  → module HomeLayout
  → section handles a user action
  → module hook prepares or reads feature state
  → module service calls the API client
  → separate Express backend
  → service result/error returns to the hook
  → section renders loading, result or error UI
```

`src/lib/apiClient.ts` is the shared ofetch client. The browser calls the relative `/api/v1` and `next.config.ts` rewrites `/api/v1/*` and `/api/auth/*` to `API_PROXY_TARGET`, so the session cookie is first-party. `NEXT_PUBLIC_API_MOCKS=on` lets module services read `mock-data/api` in development only. No module service uses the client yet; pages still read their `*.demo.ts` files. The Login demo does not call it.

## 6. Starting a feature

1. Read `AGENTS.md` first. It routes you to only the rules relevant to the task. Read `.ai/domain.md` when the feature involves a workflow, role or module, and read your feature's section in `docs/PRD.md` for its exact rules and "Done when" checks.
2. Search existing team memory before coding. For example: `rg "scope:routing" .ai/memory` or use the relevant area such as `scope:api`, `scope:jsx` or `scope:tenancy`.
3. Find the route in `src/app/` and its matching business-domain directory in `src/modules/`. Check `.ai/rules/routing.md` and `.ai/rules/folder-structure.md` before adding paths.
4. Inspect nearby code and reuse only what fits. The current `src/components/` files are starter examples. For reusable UI copies, start at `.ai/reference/reusable-components/reusable-components/README.md`; copy and adapt a component only when the feature needs it.
5. Keep the route page thin. Build feature composition in its module home layout, put page areas in sections, and add service/hooks/provider files only as needed. Keep API types and validation schemas in their documented module folders once those folders and dependencies are introduced.
6. Read the rules from the AGENTS router: commonly `jsx.md`, `api.md`, `hooks.md`, `error-handling.md`, `multi-tenancy.md` and `design-system.md`. Read the Vercel skill by path for React/Next performance decisions; read the installed Next docs before using a Next API.
7. Run the checks that match your change: `npm run lint`, `npx tsc --noEmit`, `npm run ai:check` after editing AI instructions/rules/memory, and `npm run build` when a full Next build is appropriate. There is no test script in `package.json` today.

## 7. Shared conventions: decisions versus implementation

| Topic | Documented convention | What exists now |
|---|---|---|
| API | Thin per-module services; central client/config; preserve backend response/error shape | `apiClient`, `apiError`, mock adapter and `src/configs/` exist; no feature services yet |
| Validation | Zod schema outside the form component | Zod is a dependency (client and env); no form schemas yet |
| Authentication | Transport is undecided; isolate it in the future API client. Backend permissions are authoritative | Login is text only; no auth flow or route guards |
| Multi-tenancy | Company slug selects a route, never authorizes. Tenant cache keys include authenticated company ID and role; clear cache on logout/company switch | Dynamic slug routes exist; `QueryProvider` and `createApiKeys` exist, but there is still no session resolver (the cache clears on a slug change until login lands) |
| Caching | TanStack Query for browser data; do not share tenant data across keys or full route prefetches | TanStack Query is in `package.json` with `QueryProvider` in the three layouts; no query hooks exist yet |
| Errors | Keep failures local to their section, preserve backend messages, separate empty from error UI | No route/section error-boundary files yet; `apiClient` throws a typed `ApiError` (status, code, issues, details, requestId) |
| Loading | Use route `loading.tsx` and data-area loading UI when feature behavior needs them | No `loading.tsx` files yet |
| Design system | Team choice: Airbnb, brand `#ff385c`; map tokens once into Tailwind and avoid arbitrary colors/sizes | Theme tokens are built in `src/app/globals.css`; the font is Figtree |

There is one configuration detail to notice: `next.config.ts` currently enables `cacheComponents` and `partialPrefetching`, while `.ai/rules/rendering-strategy.md` describes adopting Cache Components as a separate migration. Confirm the intended current caching model with the team before relying on either behavior for a feature; this guide does not resolve that mismatch.

## 8. Team collaboration and quality checks

The inspected local branches are `main` (current, tracking `origin/main`) and `origin/development`. The recent history contains two commits, with subjects `feat: add navbar and hero section` and `chore: initial TypeScript setup for frontend and backend`. These are observations, not enough evidence for a formal branch or commit-message policy.

No local `CONTRIBUTING` guide, `.github` workflow, pull-request template or `CODEOWNERS` file was found. The repository therefore does not document a required PR base branch, reviewer count, approval rule or merge method. Ask a maintainer which branch to target and who should review before opening a PR; do not infer a rule from the two branch names.

Available checks are defined in `package.json`: `npm run lint`, `npm run build`, `npm run dev` and `npm run start`; the repo also provides `npm run ai:check`. TypeScript can be checked with `npx tsc --noEmit`. No test command is currently configured. `tsconfig.json`, ESLint and Prettier ignore `.ai/` so reference copies and guidance are not compiled or formatted with app code.

## 9. Working with AI in this repository

- `AGENTS.md` is the small entry point. `CLAUDE.md` points to the same file. The router tells an agent which `.ai/rules/` file to read; avoid loading the entire rules tree or reference copies for every task.
- `.ai/README.md` explains starting a session and logging corrections. Search `.ai/memory/` for the relevant scope before coding; lasting decisions and corrections are shared across sessions.
- Use `.ai/rules/INDEX.md` to locate a rule. Use `.ai/domain.md` for business language and `.ai/PROJECT-CHOICES.md` for the design-system decision.
- Follow the current task’s instruction first, then the Vercel skill, then `.ai/rules`. For Next APIs, consult the installed version’s docs. If a rule or the implementation looks inconsistent, tell the team and avoid silently inventing a new pattern.
- If AI instructions or rules change, run `npm run ai:check`. Do not paste secrets or authentication tokens into code, memory or prompts.

## AI learning prompt

Copy this prompt together with the full guide above when you want an AI tool to teach you the project:

```text
Act as my frontend architecture mentor for StockFlow. Use the entire supplied Frontend Architecture Guide as the source of truth, and distinguish clearly between code that exists today and conventions planned for future features.

Teach me one concept at a time. Start by asking which area I want to understand, or offer a short choice of topics from the guide. Explain each concept in beginner-friendly language, then connect its folders and architecture layers using real paths and examples from this repository—especially the Login demonstration module. For planned API flows, label them as planned and do not imply that Login already calls the backend.

After each concept, ask what is unclear. If I show confusion, clarify that point with a smaller example before moving forward. Do not jump ahead until I understand or ask to continue. Follow the documented conventions and current project state; do not invent new architecture, dependencies, authentication behavior, branch rules or code that is not present. When the guide and repository appear to disagree, point out the mismatch and help me identify the relevant AGENTS.md or .ai/rules/ file.
```
