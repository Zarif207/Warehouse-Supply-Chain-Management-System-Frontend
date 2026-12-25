> Groups 1 to 5 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Inventory and ledger

- [x] 1.1 Types from `inventory.json`, `inventory.product.json`, `stock-movements.json`, `batches.json`; replace `TMovementType` with the 12 `movement_type` values and one label map
- [x] 1.2 `inventory.service.ts` + hooks; stock movements use cursor paging with "load more"
- [x] 1.3 Batch block/unblock actions with confirm dialog and 409 handling
- [x] 1.4 Point the inventory, movements and product detail screens at the hooks; remove `inventory.demo.ts`

## 2. Purchase orders

- [x] 2.1 Rewrite `purchase-orders.types.ts` from `purchase-orders.json`, `purchase-orders.detail*.json`, `reorder-suggestions*.json`
- [x] 2.2 Service + hooks for list, detail, reorder suggestions, create and every status action
- [x] 2.3 One status label map from uppercase values; update list tabs, detail page and create form
- [x] 2.4 Approval over limit shows `APPROVAL_LIMIT_EXCEEDED`; remove `purchase-orders.demo.ts`

## 3. Receiving and putaway

- [x] 3.1 Types from `receiving.json`, `receipts.detail.json`, `putaways.json`
- [x] 3.2 Receipt form sends contract lines with an `Idempotency-Key` per submit
- [x] 3.3 Putaway form sends `{ stockBalanceId, shelfId, quantity }` lines
- [x] 3.4 Remove `receiving.demo.ts` and `putaway.demo.ts`

## 4. Data-mapping fixes

- [x] 4.1 Label the PO form date "Requested" and show the promised date separately (F7)
- [x] 4.2 Add the record-phone-answer dialog (F8)
- [x] 4.3 Read the approval limit from `/me` permissions (F9)
- [x] 4.4 Add Declined and Closed tabs and the Waiting for approval timeline step (F18)
- [x] 4.5 Show reservations in their own block, not as ledger rows (F19)
- [x] 4.6 Optional: allow split receiving lines (F11)

## 5. Checks

- [x] 5.1 Walk PO-1046 (received with damage) through list, detail and receiving with mocks on
- [x] 5.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 6. Contract alignment

- [ ] 6.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 6.2 Use the 11 movement types of openapi.json and drop `PUT_BACK`
- [ ] 6.3 Remove `putawayShelfId` from the receipt; put goods on shelves with `POST /putaways`

## 7. Module 10: Purchase orders

- [x] 7.1 **Screen 10.1 Purchase orders**, option 2. Board. Build what [screens/10-purchase-orders.md](screens/10-purchase-orders.md) says under 10.1.
  - Order: step 5. Leave out the parts that wait for API-10-1; do not build them in this pass.
  - Drawing: `design-reference/draft/02-warehouse-manager/09-purchase-orders/sheet.png`
  - Patterns: UI-02, UI-03, UI-05, UI-06, UI-16, UI-21, UI-25, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `LayoutGrid`, `List`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-10-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.2 **Screen 10.2 New purchase order**, option 2. Shop from the supplier. Build what [screens/10-purchase-orders.md](screens/10-purchase-orders.md) says under 10.2.
  - Order: step 5.
  - Drawing: `design-reference/draft/02-warehouse-manager/10-new-purchase-order/sheet.png`
  - Patterns: UI-01, UI-06, UI-09, UI-21, UI-22, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Minus`, `Search`, `Trash2`, `TriangleAlert` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 7.3 **Screen 10.3 Purchase order draft: send for approval**, option 2. Short question. Build what [screens/10-purchase-orders.md](screens/10-purchase-orders.md) says under 10.3.
  - Order: step 5.
  - Drawing: `design-reference/draft/02-warehouse-manager/11-send-for-approval/sheet.png`
  - Patterns: UI-03, UI-05, UI-06, UI-10, UI-15, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Send`, `Pencil`, `Ellipsis` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 7.4 **Screen 10.4 Approve or send back**, option 4. A decision with a reason. Build what [screens/10-purchase-orders.md](screens/10-purchase-orders.md) says under 10.4.
  - Order: step 5.
  - Drawing: `design-reference/draft/02-warehouse-manager/12-approve-or-send-back/sheet.png`
  - Patterns: UI-03, UI-06, UI-15, UI-17, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `Undo2` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 7.5 **Screen 10.5 Record the supplier’s answer**, option 2. Call sheet. Build what [screens/10-purchase-orders.md](screens/10-purchase-orders.md) says under 10.5.
  - Order: step 5.
  - Drawing: `design-reference/draft/02-warehouse-manager/13-phone-answer/sheet.png`
  - Patterns: UI-06, UI-08, UI-16, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Phone`, `PhoneOff`, `CalendarDays` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.6 **Screen 10.6 Follow a purchase order and close it**, option 4. Closing it. Build what [screens/10-purchase-orders.md](screens/10-purchase-orders.md) says under 10.6.
  - Order: step 5. Leave out the parts that wait for API-8-2; do not build them in this pass.
  - Drawing: `design-reference/draft/02-warehouse-manager/14-follow-and-close/sheet.png`
  - Patterns: UI-04, UI-06, UI-10, UI-15, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Printer`, `Phone`, `PackageCheck`, `PackageX`, `PackageOpen` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`
  - Gaps: API-8-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 8. Module 11: Receiving and putaway

- [x] 8.1 **Screen 11.1 Arrivals**, option 4. List and contents. Build what [screens/11-receiving-and-putaway.md](screens/11-receiving-and-putaway.md) says under 11.1.
  - Order: step 6.
  - Drawing: `design-reference/draft/03-warehouse-staff/03-arrivals/sheet.png`, `design-reference/draft/03-warehouse-staff/03-arrivals/sheet-mobile.png`
  - Patterns: UI-05, UI-06, UI-14, UI-21, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Truck`, `Phone`, `Printer`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.2 **Screen 11.2 Count a delivery**, option 2. Number pad. Build what [screens/11-receiving-and-putaway.md](screens/11-receiving-and-putaway.md) says under 11.2.
  - Order: step 6.
  - Drawing: `design-reference/draft/03-warehouse-staff/04-count-delivery/sheet.png`, `design-reference/draft/03-warehouse-staff/04-count-delivery/sheet-mobile.png`
  - Patterns: UI-06, UI-07, UI-11, UI-16, UI-21, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Delete`, `ScanBarcode`, `ArrowLeft` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.3 **Screen 11.3 Quality check: batch, expiry, damage**, option 3. Mark the pieces. Build what [screens/11-receiving-and-putaway.md](screens/11-receiving-and-putaway.md) says under 11.3.
  - Order: step 6.
  - Drawing: `design-reference/draft/03-warehouse-staff/05-quality-check/sheet.png`, `design-reference/draft/03-warehouse-staff/05-quality-check/sheet-mobile.png`
  - Patterns: UI-06, UI-07, UI-11, UI-21, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `X`, `Check`, `RotateCcw` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.4 **Screen 11.4 Goods receipt**, option 2. Paper receipt. Build what [screens/11-receiving-and-putaway.md](screens/11-receiving-and-putaway.md) says under 11.4.
  - Order: step 6.
  - Drawing: `design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet.png`, `design-reference/draft/03-warehouse-staff/06-receipt-saved/sheet-mobile.png`
  - Patterns: UI-06, UI-11, UI-21, UI-24, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Printer`, `ArrowRight` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.5 **Screen 11.5 Waiting for a shelf**, option 2. Shelf signs. Build what [screens/11-receiving-and-putaway.md](screens/11-receiving-and-putaway.md) says under 11.5.
  - Order: step 6.
  - Drawing: `design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet.png`, `design-reference/draft/03-warehouse-staff/07-putaway-queue/sheet-mobile.png`
  - Patterns: UI-06, UI-21, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `ScanBarcode`, `PackageOpen` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.6 **Screen 11.6 Put goods on a shelf**, option 1. Three steps. Build what [screens/11-receiving-and-putaway.md](screens/11-receiving-and-putaway.md) says under 11.6.
  - Order: step 6.
  - Drawing: `design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet.png`, `design-reference/draft/03-warehouse-staff/08-put-on-shelf/sheet-mobile.png`
  - Patterns: UI-06, UI-08, UI-19, UI-21, UI-23, UI-26, UI-27, UI-30 in `docs/planning/ui-references.md`. Icons: `ScanBarcode`, `Check`, `Package`, `RotateCcw`, `Grid3x3` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 9. Module 12: Stock, batches and reorder

- [ ] 9.1 **Screen 12.1 Inventory**, option 3. List and detail. Build what [screens/12-stock-batches-and-reorder.md](screens/12-stock-batches-and-reorder.md) says under 12.1.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/17-inventory/sheet.png`
  - Patterns: UI-02, UI-03, UI-05, UI-06, UI-14, UI-20, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `ArrowRightLeft`, `ShoppingCart`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.2 **Screen 12.2 Stock of one product by shelf and batch**, option 2. On the floor plan. Build what [screens/12-stock-batches-and-reorder.md](screens/12-stock-batches-and-reorder.md) says under 12.2.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/18-stock-by-shelf/sheet.png`
  - Patterns: UI-06, UI-14, UI-15, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `ArrowRightLeft`, `ClipboardCheck`, `MapPin` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-6-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.3 **Screen 12.3 Stock movements**, option 3. From and to. Build what [screens/12-stock-batches-and-reorder.md](screens/12-stock-batches-and-reorder.md) says under 12.3.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/19-stock-movements/sheet.png`
  - Patterns: UI-02, UI-03, UI-05, UI-06, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `ArrowRight`, `ArrowRightLeft`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-12-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 10. Finish

- [ ] 10.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 10.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 10.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 10.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
