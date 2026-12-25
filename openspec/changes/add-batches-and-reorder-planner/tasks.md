> Groups 1 to 4 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Batches

- [x] 1.1 Types from `batches.json`, `batches.journey.json`, `batches.recipients.json`, `batches.block.json`, `batches.recall.json`
- [x] 1.2 Service + hooks for list, journey, recipients, block, unblock, recall
- [x] 1.3 `/batches` list with search, status and expiry filters
- [x] 1.4 `/batches/[batchId]` with journey, locations, recipients, block and unblock dialogs and the recall email

## 2. Reorder planner

- [x] 2.1 One query that reads every page of `GET /reorder-suggestions`; the sums on top are counted on the client
- [x] 2.2 `/reorder-planner` table with warehouse and status filters
- [x] 2.3 Detail panel with the working and an editable quantity; "Create draft purchase order" opens the purchase-order form with that quantity

## 3. Shell

- [x] 3.1 Sidebar items "Batches" and "Reorder planner" for owner and manager

## 4. Checks

- [x] 4.1 Walk both pages as owner and manager with mocks; staff sees access denied
- [x] 4.2 Run lint, tsc and build

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 5. Contract alignment

- [ ] 5.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 5.2 Reshape the batch and suggestion types to API-12-2, API-12-3, API-12-4 and API-12-5

## 6. Module 12: Stock, batches and reorder

- [ ] 6.1 **Screen 12.4 Batches and expiry**, option 4. Money at risk. Build what [screens/12-stock-batches-and-reorder.md](screens/12-stock-batches-and-reorder.md) says under 12.4.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/20-batches/sheet.png`
  - Patterns: UI-04, UI-05, UI-06, UI-14, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `ShoppingCart`, `ArrowLeftRight`, `Ban`, `CalendarClock` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-12-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 6.2 **Screen 12.5 Batch detail and recall**, option 1. Where it is now and 4. The moment before. Build what [screens/12-stock-batches-and-reorder.md](screens/12-stock-batches-and-reorder.md) says under 12.5.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/21-batch-recall/sheet.png`
  - Patterns: UI-03, UI-06, UI-10, UI-11, UI-17, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Ban`, `RotateCcw`, `Phone`, `Mail`, `Printer` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`, `SmoothResizeWrapper`
  - Gaps: API-12-3, API-12-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 6.3 **Screen 12.6 Reorder planner**, option 3. Days left as bars. Build what [screens/12-stock-batches-and-reorder.md](screens/12-stock-batches-and-reorder.md) says under 12.6.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/23-reorder-planner/sheet.png`
  - Patterns: UI-06, UI-09, UI-11, UI-20, UI-21, UI-22, UI-27 in `docs/planning/ui-references.md`. Icons: `ShoppingCart`, `Info` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`
  - Gaps: API-12-5 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 7. Finish

- [ ] 7.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 7.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 7.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 7.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
