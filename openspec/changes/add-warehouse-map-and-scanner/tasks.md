> Groups 1 to 3 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Warehouse map

- [x] 1.1 Shelf detail service + hook (`GET /shelves/{id}`)
- [x] 1.2 `/warehouses/[warehouseId]/map` grid with four states and text labels, special locations, list view on phones
- [x] 1.3 Product search that marks the shelves holding the product
- [x] 1.4 Shelf panel with contents, count link and batch link; link from the warehouse page

## 2. Scanner

- [x] 2.1 Types, lookup service, batch send service and hooks
- [x] 2.2 Offline queue in local storage with `clientScanId`, sent on reconnect, "N scans waiting"
- [x] 2.3 `/scan` page: typed code, camera when available, unknown code message, receiving and count contexts
- [x] 2.4 Sidebar item "Scan" for every role

## 3. Checks

- [x] 3.1 Walk both pages with mocks as owner and staff; scan with the network off
- [x] 3.2 Run lint, tsc and build

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 4. Contract alignment

- [ ] 4.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 4.2 Replace the scan endpoints: look a code up with `GET /products/lookup`; keep offline receiving and counting lines on the phone and send them once

## 5. Module 6: Warehouses and shelves

- [ ] 5.1 **Screen 6.5 Warehouse map**, option 4. How full, as a heat map. Build what [screens/06-warehouses-and-shelves.md](screens/06-warehouses-and-shelves.md) says under 6.5.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/05-warehouse-map/sheet.png`
  - Patterns: UI-06, UI-15, UI-16, UI-20, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Search`, `Warehouse`, `PackageOpen` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`
  - Gaps: API-6-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 6. Module 15: Picking, packing and delivery

- [ ] 6.1 **Screen 15.1 Scan**, option 2. Camera and card. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.1.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/03-warehouse-staff/09-scan/sheet.png`, `design-reference/draft/03-warehouse-staff/09-scan/sheet-mobile.png`
  - Patterns: UI-04, UI-06, UI-15, UI-21, UI-26, UI-27, UI-30 in `docs/planning/ui-references.md`. Icons: `ScanBarcode`, `Keyboard`, `History`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-7-2, API-6-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 7. Finish

- [ ] 7.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 7.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 7.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 7.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
