> Groups 1 to 4 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Transfers

- [x] 1.1 Rewrite `transfers.types.ts` from `transfers.json`, `transfers.detail.json`, `transfers.suggestions.json`
- [x] 1.2 Service + hooks for list, suggestions, create, send, receive (the list rows already carry the items, so there is no detail read)
- [x] 1.3 Receive form records good and damaged per item and shows missing as the rest (the backend body has no shelf or missing field); walk TR-21 with mocks on
- [x] 1.4 Remove the `vehicle` field and read `isSuggested` from `source === "SUGGESTION"`
- [x] 1.5 Remove `transfers.demo.ts`

## 2. Stock counts

- [x] 2.1 Types from `stock-counts.json`, `stock-counts.detail.json`, `stock-counts.detail-staff.json`
- [x] 2.2 Service + hooks for list, detail, create, save lines, submit
- [x] 2.3 Staff view hides expected quantity; manager view shows differences

## 3. Data-mapping fixes

- [x] 3.1 Count scope picker allows one shelf, rack, zone or warehouse (F14)
- [x] 3.2 Rename line reject to "Ask for recount" (F14)

## 4. Checks

- [x] 4.1 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 5. Contract alignment

- [ ] 5.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 5.2 Reshape the transfer and count types to API-16-1, API-16-2 and API-16-3

## 6. Module 16: Transfers, counts and returns

- [ ] 6.1 **Screen 16.1 Transfers between warehouses**, option 4. A good idea first. Build what [screens/16-transfers-counts-and-returns.md](screens/16-transfers-counts-and-returns.md) says under 16.1.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/22-transfers/sheet.png`
  - Patterns: UI-03, UI-04, UI-06, UI-08, UI-09, UI-11, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Truck`, `ArrowRight`, `Clock` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-16-1, API-16-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 6.2 **Screen 16.2 Stock counts and adjustments**, option 2. Shelf by shelf. Build what [screens/16-transfers-counts-and-returns.md](screens/16-transfers-counts-and-returns.md) says under 16.2.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/03-warehouse-staff/18-stock-counts/sheet.png`, `design-reference/draft/03-warehouse-staff/18-stock-counts/sheet-mobile.png`
  - Patterns: UI-03, UI-06, UI-09, UI-11, UI-21, UI-22, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `ClipboardCheck`, `Check`, `ScanBarcode`, `RotateCcw` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `MultipageModal`, `SmoothResizeWrapper`
  - Gaps: API-16-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 7. Finish

- [ ] 7.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 7.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 7.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 7.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
