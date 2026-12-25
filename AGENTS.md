<!-- stockflow-ai:start -->
# StockFlow frontend
StockFlow is a multi-tenant warehouse and supply-chain app built with Next.js App Router, TypeScript and Tailwind; its Express backend is a separate repo. MVP roles: Platform Admin, Company Owner, Warehouse Manager, Warehouse Staff (an SR is staff with a sales permission) and Supplier. Core modules: Company/Users/Permissions; Warehouse & Storage Locations; Product Catalog; Suppliers & Customers; Inventory Engine & Stock Movement Ledger; Purchase Orders; Receiving, Quality Check & Putaway; Sales Orders & Stock Reservation; Picking, Packing & Dispatch; Warehouse Transfers; Stock Counts, Adjustments & Audit. Business context: `.ai/domain.md` (read when the task names a workflow step, role or module); it lists settled and open differences with the requirements.

## Session rules
- Do not scan the repo or read whole folders. Use this router, read only what the task needs, and search with `rg`.
- Read `.ai/skills/vercel-react-best-practices/SKILL.md` and only touched rules for React/Next performance work. Never load its compiled `AGENTS.md` or the `.ai/reference` tree unless a copy is needed.
- This Next.js version differs from training: read the relevant guide in `node_modules/next/dist/docs/` before using a Next API.
- Before code, search relevant memory: `rg "scope:<area>" .ai/memory` (jsx, hooks, api, errors, folders, routing, design, navigation, tenancy, domain, backend, tooling).
- Do not commit, push, merge or open PRs unless the user asks for it in that message; leave changes uncommitted for review.

## Router
| Task | Read |
|---|---|
| JSX, screens, component/props shape | `.ai/rules/jsx.md` |
| Hooks and state | `.ai/rules/hooks.md` |
| API, services and types | `.ai/rules/api.md` |
| Errors, forms, validation and images | `.ai/rules/error-handling.md` |
| File placement and module structure | `.ai/rules/folder-structure.md` |
| Routes, groups, guards and URL map | `.ai/rules/routing.md` |
| What to copy and avoid: loading, skeletons, modals, motion | `docs/design/ui-references.md` |
| Screen layout, sections, labels and copy | `docs/design/README.md`, then only the matching artboard in `docs/design/artboards/` |
| Styling, design system and reusable UI | `.ai/rules/design-system.md` and `.ai/PROJECT-CHOICES.md` |
| Links, prefetch and loading | `.ai/rules/navigation.md` |
| SSG, ISR, SSR and streaming | `.ai/rules/rendering-strategy.md` |
| Tenant, role and cache isolation | `.ai/rules/multi-tenancy.md` |
| Feature behavior, permissions, statuses and business rules | only the needed section of `docs/PRD.md` (list headings with `rg "^#" docs/PRD.md`) |
| Project background, scope reasons and stack plan | `docs/brief.md`; the PRD wins where they differ |
| Any React/Next performance decision | `.ai/skills/vercel-react-best-practices/SKILL.md`, then only touched rules |
| Code work, environment and quality gates | `.ai/rules/working-agreement.md` |
| All rule locations | `.ai/rules/INDEX.md` |

## Precedence and work style
- A user instruction in the current task overrides a rule; log the correction in memory. Then follow Vercel skill, `.ai/rules`, and your judgment, in that order. For uncovered decisions, use the Vercel skill, then current Next docs; cite the source.
- Finish the task. End with `🔴 Red flags` for heavy work, rules not followed, better options, or conflicts.
- On touched files, remove dead code, stray `console.log`, and barrels. A performance change must not change markup or behavior; report it as follow-up.

## Reusable components: mandatory
Use these in every new or changed screen; never rebuild one or write its check by hand. Import the file directly. A design image or an older screen that does it differently does not override this.

| Need | Use |
|---|---|
| Form or flow with more than one step, or a result page | `MultipageModal` with `successErrorModalPages()` from `src/components/reusable-components/modal/multipage-modal/`; `Dialog` only for one short step |
| Any area that can grow or shrink (modal page, list card, error message, opening options) | `SmoothResizeWrapper` from `src/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper.tsx`; `MultipageModal` already has it |
| Side panel: a short form, a record's details, picking from a list | `Drawer` from `src/components/reusable-components/overlays/drawer/Drawer.tsx` |
| Conditional JSX | `ShowIf` from `src/components/reusable-components/guard/ShowIf.tsx`; if the content reads a value that can be missing, use `?.` or return early |
| Any button, above all primary and submit | `BaseButton` from `src/components/reusable-components/buttons/BaseButton.tsx`; pass `isLoading={mutation.isPending}` |
| Content image | `BaseImage` from `src/components/reusable-components/images/BaseImage.tsx`, not the raw Next image |
| Loading of data read in the browser | `CustomSuspense` from `src/components/reusable-components/layouts/wrapper/CustomSuspense.tsx` with a shape-matching skeleton; React `Suspense` where the child suspends |
| List that can be empty | `NoResultFoundWrapper` from `src/components/reusable-components/placeholder/NoResultFoundWrapper.tsx`, not a length check |

Order in a data section: error (`ErrorState`, `AccessDenied`), then `CustomSuspense`, then `NoResultFoundWrapper`, then the rows. If another shared piece is missing, polish the copy in `.ai/reference/reusable-components/` and add it to this table.

## Shared memory
- Before adding, search for a similar entry and update it instead of duplicating. Append one line to the right file when corrected or when a decision applies beyond this task: `- YYYY-MM-DD | scope:<area> | <imperative rule or decision> | why: <short reason>`.
- Use `.ai/memory/corrections.md` for agent mistakes, `.ai/memory/decisions.md` for project decisions, and `.ai/memory/backend-sync.md` for backend contracts pasted by a teammate or user. Do not log one-off work or secrets.
- When a file exceeds 80 lines or an entry becomes stable, promote it to its home rule in the same change; fold before deleting another person's entry. Follow the sync map in `.ai/rules/INDEX.md`.
- Read `.ai/README.md` for human onboarding. Run `npm run ai:check` after changing this router, rules or memory.
<!-- stockflow-ai:end -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
