# SHELL-0 — App shell
**Group:** _shell · **Role:** every role · **Flow:** none, this is the frame every flow is drawn in
**Existing route:** /[companySlug]/** layout, /supplier/** layout, /platform/** layout

![The variations](sheet.png)

## Purpose
Choose the one frame that every signed-in page lives in: menu, workspace switcher, search, warehouse filter, notifications and profile.

## On this sheet
- The menu for an owner: Dashboard, My tasks, Buying, Selling, Stock, Company
- The workspace switcher, because one account can belong to more than one company
- The warehouse filter, search, notifications and help
- The owner dashboard as neutral page content, equal in all eight

## The 8 variations
1. **White sidebar, grouped menu** — A white 248 px sidebar with folding groups (Buying, Selling, Stock, Company), the workspace switcher on top, the trial card at the bottom, and a slim top bar with search and warehouse. Closest to the sidebar already designed in `docs/design`.
2. **Dark rail and a section panel** — Six areas live in a dark icon rail; the panel beside it lists the pages of the chosen area. Two small steps instead of one long menu.
3. **Menu across the top** — No sidebar. The areas sit in the top bar and open as menus, so tables get the full 1,240 px width.
4. **Page as a sheet** — The menu lies on the grey background with every page visible and nothing folded; the work area is one raised white sheet.
5. **Dark sidebar, one flat list** — The dark dotted surface of the home page hero becomes the sidebar. One flat list, pink counts, no groups to open.
6. **Icon rail and a waiting list** — The menu shrinks to icons, and the space it frees holds a fixed right column with the decisions waiting for this person.
7. **Dark command bar** — Company, warehouse and search sit in one dark bar across the top. A narrow grouped menu stays underneath, with the main action at its foot.
8. **Floating dock** — The page is empty of chrome. A dark dock floats at the bottom with the five areas and search, the same pattern as a phone.

## What Phase 2 uses
Every Phase 2 screen is drawn inside **variation 1**. That is a working assumption made in the brief, not a choice. When another shell is chosen, only `app()` in `_shell/kit.mjs` changes and the sheets can be rendered again. The menu contents change by role: staff, supplier and platform each get their own short list.

## Open questions
- Does the menu show counts next to each page? **Taken:** yes for tasks and for lists that wait for a person, no elsewhere.
- The plan card needs the trial end date, and there is no endpoint for an owner to read the subscription. **Taken:** drawn, and logged as a gap under CO-16.
