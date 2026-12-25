## Why

The design canvas "Website" page group (Home, Features, Pricing, Book a demo, mega menu) is only partly built. `/` and `/pricing` lack the 3D scenes, visuals, large red blocks and several sections; `/features`, `/contact` and the mega menu do not exist. Solutions is out of scope: it comes with `feature/from-shahariat` when that branch is merged into `development`.

## What Changes

- Shared chrome from `SiteNav` and `SiteFooter`: two-row header (app pills, search, language menu, Talk to sales), mega menus for Features, Solutions and Resources, multi-column footer, floating help chat.
- `/`: add the product video dialog, the dashboard/laptop/phone mockup, "Follow one order" scroll story, animated purchase and sales demos, illustrations, approval rules, icon marquee and the red sections.
- `/pricing`: add the 3D tiers scene and mascot; keep prices and plan limits from the public plans API.
- New `/features` and `/contact`. `/solutions` is not built here; its header and footer links are turned on once the page is in `development`.
- 3D scenes (hero, journey, dock, racks, pack, transfer, tiers, deliver).

## Source

Design canvas version 1797680317-90bb (read 2026-12-21). It wins for layout, order and copy; the PRD wins for behaviour and facts.

## Backend

Checked against the backend repo (`origin/stage`, 2026-12-21). One public read is needed for these pages, `GET /plans`. It is not in openapi.json (checked 2026-12-25): it is API-5-3 in `docs/planning/missing-apis.md`. Until it exists, `/pricing` and the Home pricing block show their error state in production, never made-up prices. There is no demo-request or contact endpoint, so nothing is sent from `/contact`. Screen notes followed: F15 (transfers are on every plan, the AI limit is set by the platform) and F17 (PRD status names instead of "Reserved" and "Shipped" badges).

## Where the design cannot be copied as is

- Copy that the PRD decision of 2026-12-16 rules out ("No payment needed", "no payment needed" hero note) is replaced with PRD copy.
- "Book a demo" has no endpoint: the form validates and shows the success state only; it must not claim a calendar invite was sent.
- Footer and menu links to pages that do not exist (blog, legal, free tools, status) are shown as plain text until built.
- Language menu and search are visual only; the app stays English.
- Contact details in the design are sample data (`[YOUR OFFICE ADDRESS]`).

## Decisions (2026-12-21)

1. 3D: the scenes are written again with `three` (new dependency, chosen by the user); the canvas script cannot be read.
2. Colour: the website uses the canvas red `#EE0000` through separate `site-*` theme tokens; the app primary is unchanged.

## Impact

- Files: `src/components/{Navbar,Footer}.tsx`, `src/modules/public/{landing,pricing,features,contact}/`, `src/modules/shared/{scene3d,site}/`, `public/website/`, `src/app/(public)/`, `src/app/globals.css`, `src/schemas/public/`, `.ai/rules/routing.md`.
