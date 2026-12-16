# Reusable components (copied from housekeeping-front, 2026-10-21)

Direct copies of the owner's reusable components from `housekeeping-front/src/components/reusable-ui-blocks/` (read-only source), same folder structure. They are the FOUNDATION for a new project.

## How a future session uses this folder
1. When a new project needs one of these (a modal, a form, a drawer, a no-result wrapper...), REUSE the copy from here if possible. Do not rebuild it from scratch.
2. Polish the copy to the project: use the chosen design system and brand color (`rules/design-system.md`), no arbitrary values or hard-coded colors, tidy over-engineering.
3. The files are copies as they are. Import paths still say `@/components/reusable-ui-blocks/...`; when placed in a project, put them under `src/components/reusable-components/` (preferred name) and adjust the paths.

## What is here
```
reusable-components/
├─ guard/ShowIf.tsx
├─ placeholder/no-results-found-wrapper/        NoResultFoundWrapper
├─ layouts/wrapper/CustomSuspense.tsx           use when a loading wrapper is needed
├─ layouts/wrapper/error/                       CustomErrorBoundary, ErrorBoundary, default error UI
├─ pagination/                                  Pagination + infinite-scroll (provider, renderer, docs)
├─ modal/multipage-modal/                       MultipageModal (+ provider, utils, success/error pages)
├─ images/                                      BaseImage, avatar variations (BaseAvatar, group, active/inactive)
├─ buttons/                                     BaseButton (+ variations)
├─ tabs/                                        Tabs (over-engineered; polish)
├─ dropdown/                                    Dropdown, SelectDropdownField (wanted: a shell that takes children)
├─ overlays/drawer/                             Drawer (+ shell, search field, success/error)
├─ form/                                        GenericForm kit (react-hook-form + zod; fields, primitives)
├─ date-time/time-picker/                       Time picker (a dropdown to choose a time)
├─ utils/scroll, utils/events                   useScrollLock, escape handler (used by the modal)
└─ shared-context/                              makeSelectorContext, useContextSelector
```
Not copied on purpose (owner: not needed): BaseSkeleton (use the UI library's skeleton), Heading, useOptimisticListMutation, all charts (over-complicated), `useDebounce` (owner unsure; add it back only if needed).

## MultipageModal: what must stay and what changes
- Keep the concept: a compound `MultipageModal` with `.Page`s; `goTo(...)` (including the shared success and error pages) and `getPayload(...)` are called straight from hooks, so there is no prop drilling; a modal instance lives in a specific folder and opens from there.
- Look: it should look like the Facebook modal.
- Change: replace the over-engineered right-side vertical scrollbar handling (the body scrollbar hides and the content shifts right). The scrollbar should not shift the content; a subtle, low-opacity scrollbar. Use the simplest best-practice approach.
- Load: heavy pages (forms) load with `next/dynamic`, and the opening button preloads them on hover and focus (`rules/jsx.md` decision 8). The `framer-motion` import: see the polish table below.

## Tabs
Over-engineered per the owner. Customize it by best practice: not overkill, no performance cost.

## Dropdown: a shell
Keep a dropdown SHELL: any dropdown passes its children (content) into the shell, and the shell owns the trigger, the panel, the open state and the position. The copied `Dropdown<T>` takes an `options` list; the wanted shape is a shell that takes children (an options list can be built on top of it). Use the shell whenever a dropdown is needed.

## BaseImage
Rebuild it simply with best practice (lazy loading and a fallback) so an image never looks broken and alt text is never shown in place of an image. Decision and reasons: `rules/error-handling.md`, decision 7.

## Styling when polishing
Every copy is polished with the chosen design system (`rules/design-system.md`, decisions 4 to 6): Tailwind theme classes only, no arbitrary values, no hard-coded colors, Vercel error colors for error states.

## Polish notes from the full validation (2026-10-21)
These were checked against all 70 rules of the Vercel skill (`validation-full-2026-10-21.md`). The copies stay as they are; apply these notes when a copy is brought into a project. The skill wins over the copied code.

| Component | Finding | Rule (impact) | What to do when polishing |
|---|---|---|---|
| `layouts/wrapper/CustomSuspense.tsx` | Shows the fallback until mounted (`useIsMounted`), so children are never server-rendered and every mount flashes the skeleton | `async-suspense-boundaries` (HIGH), `rendering-hydration-no-flicker` (MEDIUM) | Drop the mount check; fallback only on `isLoading`. Prefer a real `<Suspense>` where the child fetches its own data (`rules/jsx.md` decision 7). Its `../../hooks/useIsMounted` import is not in the copies. |
| `layouts/wrapper/error/ErrorBoundary.tsx` | Already a real class boundary with `fallback(error, reset)` and `onError` | — | Use it for section errors (`rules/error-handling.md` decision 2). Replace its `console.error` with the monitoring function. `CustomErrorBoundary.tsx` is not used. |
| `form/index.ts`, `form/primitives/index.ts` | Big barrels over several folders; `primitives/index.ts` has `export * from "./host"` | `bundle-barrel-imports` (CRITICAL) | Import each field straight from its file (`rules/jsx.md` decision 9). Remove the `index.ts` files. |
| `utils/events/useEscapeHelper.ts` | The `keydown` listener is removed and added again whenever `goBack` or `close` change identity | `advanced-event-handler-refs` (LOW) | Wrap the handler with `useEffectEvent` (React 19.2+) and keep only `isOpen` in the dependencies. |
| `modal/multipage-modal/MultipageModal.tsx`, `overlays/drawer/Drawer.tsx` | Import `framer-motion` statically, so the animation library is in the first load of every page that has a modal or drawer, though it only runs after a click | `bundle-dynamic-imports` (CRITICAL), `bundle-conditional` (HIGH) | Load the open modal or drawer body with `next/dynamic`, and add `framer-motion` to `experimental.optimizePackageImports` (it is not in Next's default list). framer-motion's own `LazyMotion` is another option (framer docs, not the skill). Measure with the bundle analyzer first. |
| `tabs/`, `dropdown/` | Hidden panels unmount, so their state is lost | `rendering-activity` (MEDIUM) | For an expensive panel or menu that toggles often, use `<Activity mode>` (`rules/jsx.md` decision 12). Otherwise `ShowIf`. |
| 14 `cond && (...)` in JSX (BaseButton, TimePicker, SelectDropdownField, avatars, MultipageModal, Drawer, NoResultFoundWrapper) | None has a number on the left, so nothing renders a stray `0` | `rendering-conditional-render` (LOW): compliant | Replace them with `ShowIf` (owner's style, `rules/jsx.md` decision 12). |
| `dropdown/SelectDropdownField.tsx` | Adds a `document` `pointerdown` listener only while open | `client-event-listeners` (LOW): compliant | Keep. |
| 52 lines with arbitrary sizes or hex colors | Owner's styling rule, not a skill rule | — | Theme classes only (`rules/design-system.md` decision 5). |
| Icon imports from `lucide-react` (15 files) | Library barrel | `bundle-barrel-imports` (CRITICAL) | Keep the normal import: Next optimizes `lucide-react` and `date-fns` by default. Add `radix-ui` to `optimizePackageImports`. |

## Dependencies these copies expect (not copied)
- Project modules: `@/lib/utils` (`cn`), `@/lib/i18n`, `@/config/cache-tags/MODAL_KEYS` (modal keys), `@/lib/theme/polish/polishedBaseline`, `@/modules/shared/context/*` (the context factory exists in `shared-context/` here; keep ONE copy in a project).
- UI library (shadcn) in `@/components/ui/`: button, calendar, checkbox, input, label, popover, select, switch, textarea, tooltip.
- npm: react, react-dom, react-hook-form, @hookform/resolvers, zod, framer-motion, lucide-react, radix-ui, use-context-selector, date-fns, react-day-picker, class-variance-authority, @tanstack/react-query, next (next/image).
