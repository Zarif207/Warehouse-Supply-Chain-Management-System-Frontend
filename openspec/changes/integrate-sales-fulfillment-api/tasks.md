> Groups 1 to 7 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Sales orders

- [x] 1.1 Rewrite `sales-orders.types.ts` from `sales-orders.json` and `sales-orders.detail*.json`
- [x] 1.2 Service + hooks for list, detail, product lookup, create, confirm, reduce, cancel
- [x] 1.3 Credit limit confirm flow handles `CREDIT_LIMIT_REASON_REQUIRED`; short order (SO-5540) shows the blocked batch (the backend sends only `quantityShort`, so the screen shows "Only N available"; the batch is not named)
- [x] 1.4 Update list, detail and create screens; remove `sales-orders.demo.ts`

## 2. Picking and packing

- [x] 2.1 Types from `pick-lists.json` and `sales-orders.packing.json`
- [x] 2.2 Service + hooks for start picking, pick line, missing line, packing view, pack
- [x] 2.3 Remove `picking.demo.ts`

## 3. Dispatch

- [x] 3.1 Types from `deliveries.json`; drop the stored plain delivery code field
- [x] 3.2 Service + hooks for dispatch, complete (Idempotency-Key), fail, retry, return, override
- [x] 3.3 Wrong code shows `codeTriesLeft`; `CODE_LOCKED` disables the form; remove `dispatch.demo.ts`
- [x] 3.4 "Show code again" calls `POST /deliveries/{id}/reissue-code`, shows the returned code once in a dialog, never caches it, and warns that the old code stops working

## 4. Invoices and payments

- [x] 4.1 Types from `invoices.json`, `invoices.detail.json`, `sales-orders.invoices.json`
- [x] 4.2 Invoice list (proposed endpoint), detail with revisions (no PDF link in the contract yet: the page prints from the browser)
- [x] 4.3 Shop payments ledger (one read in the mock; no cursor yet), collections, record payment (Idempotency-Key), hand-in, reverse
- [x] 4.4 Remove `invoices.demo.ts`, `payments.demo.ts` and `shop-ledger.demo.ts`

## 5. Returns

- [x] 5.1 Types from `returns.json`, `returns.detail.json`, `quarantine.json`
- [x] 5.2 Record return and quarantine decision forms; remove `returns.demo.ts`

## 6. Data-mapping fixes

- [x] 6.1 Credit override reason field on confirm (F1)
- [x] 6.2 Discount and manager price override in the order form (F2)
- [x] 6.3 Four payment states including derived Overdue (F3)
- [x] 6.4 Itemised returns with reason enum in the delivery card (F4)
- [x] 6.5 Payment method selector at delivery (F5)
- [x] 6.6 Lock "Ships from" for sales reps (F10)
- [x] 6.7 Remove the due/balance selector from returns (F12)
- [x] 6.8 Use PRD status labels everywhere (F17)
- [x] 6.9 Remove `delivery_failed` from the order status map; show a failed attempt from the delivery (`FAILED`, `failureReason`, `failureOutcome`) until Q20 is answered
- [x] 6.10 Replace delivery status `quarantine` with `FAILED` + `RETURNED_TO_QUARANTINE`; read the order status from `orderStatus`
- [x] 6.11 Shop payment states follow `collection_status` (`WITH_COLLECTOR`, `HANDED_IN`); remove `received`
- [x] 6.12 Remove the packing box type selector (DM-50)

## 7. Checks

- [x] 7.1 Walk SO-5531 (delivery, return, two invoice versions, two payments) with mocks on
- [x] 7.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 8. Contract alignment

- [ ] 8.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 8.2 Use the order and delivery statuses of openapi.json; show `DELIVERY_FAILED` and `RETURNED` on the order
- [ ] 8.3 Remove the calls to endpoints that do not exist; each one comes back with its gap entry

## 9. Module 13: Sales orders

- [x] 9.1 **Screen 13.1 Sales orders**, option 4. The way of an order. Build what [screens/13-sales-orders.md](screens/13-sales-orders.md) says under 13.1.
  - Order: step 7. Leave out the parts that wait for API-13-1; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/05-sales-orders/sheet.png`
  - Patterns: UI-02, UI-03, UI-05, UI-06, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Pencil`, `Check`, `ListChecks`, `Package`, `Truck`, `Store`, `Banknote` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-13-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.2 **Screen 13.2 New sales order**, option 4. One product at a time. Build what [screens/13-sales-orders.md](screens/13-sales-orders.md) says under 13.2.
  - Order: step 7. Leave out the parts that wait for API-7-1; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/06-new-sales-order/sheet.png`
  - Patterns: UI-06, UI-09, UI-16, UI-21, UI-22, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Delete`, `ScanBarcode`, `Search`, `Percent` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-7-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.3 **Screen 13.3 Pending sales order**, option 2. Where it stands. Build what [screens/13-sales-orders.md](screens/13-sales-orders.md) says under 13.3.
  - Order: step 7. Leave out the parts that wait for API-13-2; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/07-pending-order/sheet.png`
  - Patterns: UI-06, UI-10, UI-15, UI-19, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `Package`, `Truck`, `Store`, `Phone` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`
  - Gaps: API-13-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.4 **Screen 13.4 Confirm and reserve stock**, option 2. On the shelf. Build what [screens/13-sales-orders.md](screens/13-sales-orders.md) says under 13.4.
  - Order: step 7. Leave out the parts that wait for API-13-2; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/08-confirm-and-reserve/sheet.png`
  - Patterns: UI-06, UI-07, UI-16, UI-21, UI-22, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `TriangleAlert` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`, `MultipageModal`
  - Gaps: API-13-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.5 **Screen 13.5 Delivered order**, option 2. On the map. Build what [screens/13-sales-orders.md](screens/13-sales-orders.md) says under 13.5.
  - Order: step 7.
  - Drawing: `design-reference/draft/05-shops/11-delivered-order/sheet.png`
  - Patterns: UI-05, UI-06, UI-15, UI-19, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Truck`, `ReceiptText`, `Banknote`, `MapPin` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 10. Module 14: Invoices and payments

- [x] 10.1 **Screen 14.1 Invoices**, option 2. Paper wall. Build what [screens/14-invoices-and-payments.md](screens/14-invoices-and-payments.md) says under 14.1.
  - Order: step 8. Leave out the parts that wait for API-14-1; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/09-invoices/sheet.png`
  - Patterns: UI-02, UI-06, UI-20, UI-21, UI-24, UI-27 in `docs/planning/ui-references.md`. Icons: `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-14-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 10.2 **Screen 14.2 Invoice**, option 4. The money first. Build what [screens/14-invoices-and-payments.md](screens/14-invoices-and-payments.md) says under 14.2.
  - Order: step 8. Leave out the parts that wait for API-14-1; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/10-invoice/sheet.png`
  - Patterns: UI-06, UI-14, UI-15, UI-19, UI-21, UI-24, UI-27 in `docs/planning/ui-references.md`. Icons: `Printer`, `ReceiptText`, `Banknote`, `Maximize2` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-14-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 10.3 **Screen 14.3 Record a payment and split it**, option 2. Filling the orders. Build what [screens/14-invoices-and-payments.md](screens/14-invoices-and-payments.md) says under 14.3.
  - Order: step 10.
  - Drawing: `design-reference/draft/05-shops/12-record-payment/sheet.png`
  - Patterns: UI-06, UI-07, UI-10, UI-17, UI-20, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Banknote`, `Smartphone`, `Landmark` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 10.4 **Screen 14.4 Shop ledger: bills and payments**, option 4. Order by order. Build what [screens/14-invoices-and-payments.md](screens/14-invoices-and-payments.md) says under 14.4.
  - Order: step 10. Leave out the parts that wait for API-14-2, API-14-3, API-16-5; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/13-shop-ledger/sheet.png`
  - Patterns: UI-06, UI-08, UI-10, UI-15, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Printer`, `Banknote`, `Phone`, `Undo2`, `HandCoins` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-14-2, API-14-3, API-16-5 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 11. Module 15: Picking, packing and delivery

- [x] 11.1 **Screen 15.2 Orders to pick**, option 3. One suggestion. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.2.
  - Order: step 8.
  - Drawing: `design-reference/draft/03-warehouse-staff/10-pick-lists/sheet.png`, `design-reference/draft/03-warehouse-staff/10-pick-lists/sheet-mobile.png`
  - Patterns: UI-04, UI-05, UI-06, UI-20, UI-21, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Printer`, `ChevronRight` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.2 **Screen 15.3 Pick an order**, option 4. In front of the rack. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.3.
  - Order: step 8. Leave out the parts that wait for API-15-1, API-15-2; do not build them in this pass.
  - Drawing: `design-reference/draft/03-warehouse-staff/11-pick-order/sheet.png`, `design-reference/draft/03-warehouse-staff/11-pick-order/sheet-mobile.png`
  - Patterns: UI-06, UI-09, UI-21, UI-23, UI-26, UI-27, UI-30 in `docs/planning/ui-references.md`. Icons: `ScanBarcode`, `Check`, `TriangleAlert`, `ArrowRight` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-15-1, API-15-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.3 **Screen 15.4 Pack an order**, option 3. Scan every piece. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.4.
  - Order: step 8.
  - Drawing: `design-reference/draft/03-warehouse-staff/12-pack-order/sheet.png`, `design-reference/draft/03-warehouse-staff/12-pack-order/sheet-mobile.png`
  - Patterns: UI-06, UI-11, UI-21, UI-22, UI-23, UI-26, UI-27, UI-30 in `docs/planning/ui-references.md`. Icons: `ScanBarcode`, `Check`, `PackageCheck` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `MultipageModal`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.4 **Screen 15.5 Assign a delivery**, option 4. Map. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.5.
  - Order: step 9.
  - Drawing: `design-reference/draft/03-warehouse-staff/13-assign-delivery/sheet.png`
  - Patterns: UI-06, UI-10, UI-17, UI-18, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Truck`, `MapPin`, `Warehouse` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.5 **Screen 15.6 Dispatch**, option 4. Map. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.6.
  - Order: step 9. Leave out the parts that wait for API-15-3; do not build them in this pass.
  - Drawing: `design-reference/draft/03-warehouse-staff/14-dispatch/sheet.png`, `design-reference/draft/03-warehouse-staff/14-dispatch/sheet-mobile.png`
  - Patterns: UI-02, UI-05, UI-06, UI-14, UI-21, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Phone`, `MapPin`, `Truck`, `Warehouse`, `Copy`, `List` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-15-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.6 **Screen 15.7 Send the goods out**, option 3. Load the van. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.7.
  - Order: step 9. Leave out the parts that wait for API-15-3; do not build them in this pass.
  - Drawing: `design-reference/draft/03-warehouse-staff/15-send-out/sheet.png`, `design-reference/draft/03-warehouse-staff/15-send-out/sheet-mobile.png`
  - Patterns: UI-06, UI-11, UI-17, UI-21, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Truck`, `Check` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`, `CustomSuspense`, `NoResultFoundWrapper`
  - Gaps: API-15-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.7 **Screen 15.8 Complete a delivery and take payment**, option 4. On the invoice. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.8.
  - Order: step 9. Leave out the parts that wait for API-15-4; do not build them in this pass.
  - Drawing: `design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet.png`, `design-reference/draft/03-warehouse-staff/16-complete-delivery/sheet-mobile.png`
  - Patterns: UI-06, UI-17, UI-21, UI-22, UI-24, UI-26, UI-27, UI-30 in `docs/planning/ui-references.md`. Icons: `Banknote`, `Smartphone`, `Landmark`, `Printer`, `Undo2` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`
  - Gaps: API-15-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 11.8 **Screen 15.9 Failed delivery and new attempt**, option 4. Side panel. Build what [screens/15-picking-packing-and-delivery.md](screens/15-picking-packing-and-delivery.md) says under 15.9.
  - Order: step 9. Leave out the parts that wait for API-15-5; do not build them in this pass.
  - Drawing: `design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet.png`, `design-reference/draft/03-warehouse-staff/17-failed-delivery/sheet-mobile.png`
  - Patterns: UI-06, UI-08, UI-10, UI-17, UI-21, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Lock`, `X`, `MapPin`, `Banknote`, `Ellipsis`, `Undo2`, `RotateCw` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-15-5 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 12. Module 16: Transfers, counts and returns

- [ ] 12.1 **Screen 16.3 Returns and quarantine**, option 2. One by one. Build what [screens/16-transfers-counts-and-returns.md](screens/16-transfers-counts-and-returns.md) says under 16.3.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/03-warehouse-staff/19-returns-quarantine/sheet.png`
  - Patterns: UI-06, UI-08, UI-09, UI-17, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Undo2`, `PackageCheck`, `Trash2`, `ChevronLeft`, `ChevronRight`, `Plus` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-16-4, API-16-5 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 13. Finish

- [ ] 13.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 13.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 13.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 13.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
