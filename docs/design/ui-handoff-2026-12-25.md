# UI handoff, 2026-12-25

For the frontend Claude session. A backend session started this UI work by mistake. The owner wants
you to own it from here. Treat its code as an unreviewed draft: keep, fix or replace it.

Read first: `AGENTS.md`, `docs/design/ui-references.md` (good and bad examples) and
`docs/design/ui-corrections.md` (rules R1 to R8).

## What the owner asked for

1. Modals: bold title, muted description, clear hierarchy, not cramped. Follow the "Add Skills" modal.
2. Every open, close and action control shows the pointer cursor.
3. A focused input shows one border, never two.
4. A form with little data opens in a modal, or in a drawer from the right so the user stays on the
   page. Keep a demo drawer.
5. Several steps use the shared `MultipageModal`. Never hand-build steps.
6. An area that grows or shrinks does it smoothly, with a reusable smooth resize wrapper.
7. Loading: titles, buttons and card frames stay. Only the area waiting for data shows a skeleton,
   one block per group. Sections load on their own and in parallel.
8. Rebuild the idea in a `demo-ui` route. Note what the owner likes and dislikes, use it in OpenSpec
   planning, and ask the owner when something is unclear.

## References

| What                                            | Where                                                                                                     |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Skills page (live, needs the owner's login)     | https://dev.metroinhouse.com/en/profile/354/skills                                                        |
| Profile page                                    | https://dev.metroinhouse.com/en/profile/354                                                               |
| Source code                                     | `D:\spacecats\inhouse-manager-and-vendor\front-end-starter-and-housekeeping-front\housekeeping-front\src` |
| Screenshots (outside both repos, do not commit) | `E:\Projects\warehouse-management\ui-reference-shots\`                                                    |

In the source: `components/reusable-ui-blocks/layouts/wrapper/smooth-resize/`,
`components/reusable-ui-blocks/modal/multipage-modal/`, and
`modules/profile/profile-by-id/` (`skills/`, `shared/ui/StaffSectionCard.tsx`, `shared/ui/StaffModalShell.tsx`).

## Measured on the reference

- The profile page reads its data through nine Next.js Server Actions. Each started only when the one
  before had ended, so sections are not loaded in parallel. Copy the section skeletons, not this.
- "Ongoing Tasks" and "Skills & Expertise" show a count of 0 while loading.
- The task skeleton is about 24px shorter than the loaded cards, so the content below jumps.

## Draft already in the working tree (uncommitted)

The tree also holds other uncommitted work that was there before. Do not revert whole files blindly.

| Change                                                          | Files                                                                                                       |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Single focus border and pointer cursor, app-wide                | `src/app/globals.css`, `Navbar.tsx`, `WorkspaceTopbar.tsx`                                                  |
| Darker, larger field labels, app-wide                           | `src/components/ui/label.tsx`                                                                               |
| New close button and bolder title on every `Dialog`, app-wide   | `src/components/ui/dialog.tsx`, `reusable-components/buttons/CloseButton.tsx`                               |
| Grey `soft` button variant for Cancel                           | `src/components/ui/button.tsx`                                                                              |
| Modal restyle, `description` prop, smooth resize built in       | `reusable-components/modal/multipage-modal/`                                                                |
| Right-side drawer                                               | `reusable-components/overlays/drawer/Drawer.tsx`                                                            |
| Smooth resize wrapper (a shorter rewrite of the reference hook) | `reusable-components/layouts/wrapper/smooth-resize/`                                                        |
| Demos                                                           | `/demo-ui` (New company modal and drawer); staff profile and skills are under "Show the design rules" there |
| Notes                                                           | `docs/design/ui-references.md`, `docs/design/ui-corrections.md`, `AGENTS.md`, `openspec/config.yaml`        |

## State

- Passed: `tsc --noEmit`, ESLint on the touched folders, `npm run ai:check`, and the three demo pages
  answer 200.
- Not done: nobody has opened any of it in a browser. Look, motion, focus border, cursor, keyboard
  use and mobile width are all unverified. No production build was run.

## Your tasks

1. Open the three demo pages with Playwright on the running dev server and compare them with the
   screenshots. Start no second dev server.
2. Check the list at the end of `docs/design/ui-references.md`, then fix what fails.
3. Review the app-wide changes on real screens, especially the labels and the `Dialog` forms.
4. Report to the owner with screenshots. Do not commit.

## Ask the owner

- StockFlow keeps its pink and corner radius, or takes the reference's pill-shaped fields and buttons?
- Should the existing `Dialog` forms also move to the new modal layout and smooth resize?
- Should "New company" be the modal or the drawer in the real screen?
