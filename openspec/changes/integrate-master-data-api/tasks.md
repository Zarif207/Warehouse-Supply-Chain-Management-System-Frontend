> Groups 1 to 6 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Products

- [x] 1.1 Rewrite `products.types.ts` from `mock-data/api/products.json` and `products.detail.json`
- [x] 1.2 Add `products.service.ts` + hooks (list, detail, lookup, categories, create, update, deactivate)
- [x] 1.3 Update products table, detail and form fields to the new names; prices use `money.ts`
- [x] 1.4 Remove the `products.demo.ts` import

## 2. Warehouses

- [x] 2.1 Rewrite `warehouses.types.ts` from `warehouses.json`, `warehouses.detail.json`, `warehouses.map.json`, `shelves.detail.json`
- [x] 2.2 Add service + hooks (list, detail, map, shelf, create, update, add zone/rack/shelf)
- [x] 2.3 Update warehouses list and `[warehouseId]` map page; remove `warehouses.demo.ts`

## 3. Suppliers

- [x] 3.1 Rewrite `suppliers.types.ts` from `suppliers.json`, `suppliers.detail.json`, `suppliers.payables.json`
- [x] 3.2 Add service + hooks (list, detail, payables with cursor, create, update, invite, record payment with Idempotency-Key)
- [x] 3.3 Update suppliers list and `[supplierId]` page; remove `suppliers.demo.ts` and `supplier-ledger.demo.ts`

## 4. Customers (shops)

- [x] 4.1 Rewrite `shops.types.ts` from `shops.json` and `shops.detail.json`
- [x] 4.2 Add service + hooks (list, detail, create, update, credit terms)
- [x] 4.3 Update customers list and `[shopId]` page; remove `shops.demo.ts`

## 5. Data-mapping fixes

- [x] 5.1 Product form: `sku` (empty means generated) and `barcode` fields (DM-43)
- [ ] 5.2 Opening stock lines get a unit cost column (F16) — NOT DONE: the opening stock screen is not on this branch, it comes with `products-inventory/from-asif`; do it in `integrate-stock-and-purchasing-api`
- [x] 5.3 Shop due shown from one signed `balanceDue` (DM-47)
- [x] 5.4 Add-shop action checks `canAddShops` (F6)
- [x] 5.5 Supplier payment methods follow `payment_method`; remove `Cheque` unless the backend team adds it

## 6. Checks

- [ ] 6.1 Check each page with mocks on: loading, empty (`products.empty.json`), 403, 404 and 422 states — PARTLY: list, detail and the main mutation of each module were checked; the mock has no switch to force 403/404/422
- [x] 6.2 Record the four contracts in `.ai/memory/backend-sync.md`
- [x] 6.3 Run `npm run lint` and `npm run build`

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 7. Contract alignment

- [ ] 7.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 7.2 Remove the update calls for suppliers, shops and warehouses, and the cursor paging of the shop ledger
- [ ] 7.3 Close 5.2 as moved: opening stock with unit cost is screen 3.4
- [ ] 7.4 Finish 6.1 on the new screens: loading, empty, 403, 404 and 422

## 8. Module 6: Warehouses and shelves

- [x] 8.1 **Screen 6.1 Warehouses**, option 1. Two large cards. Build what [screens/06-warehouses-and-shelves.md](screens/06-warehouses-and-shelves.md) says under 6.1.
  - Order: step 3. Leave out the parts that wait for API-5-2; do not build them in this pass.
  - Drawing: `design-reference/draft/02-warehouse-manager/01-warehouses/sheet.png`
  - Patterns: UI-01, UI-04, UI-06, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Warehouse`, `Map`, `Plus` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-5-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.2 **Screen 6.2 New warehouse**, option 3. Side panel with what comes next. Build what [screens/06-warehouses-and-shelves.md](screens/06-warehouses-and-shelves.md) says under 6.2.
  - Order: step 3. Leave out the parts that wait for API-5-2; do not build them in this pass.
  - Drawing: `design-reference/draft/02-warehouse-manager/02-new-warehouse/sheet.png`
  - Patterns: UI-06, UI-07, UI-08, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Warehouse`, `Grid3x3`, `UserPlus` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`
  - Gaps: API-5-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.3 **Screen 6.3 Warehouse detail**, option 2. The whole floor in numbers. Build what [screens/06-warehouses-and-shelves.md](screens/06-warehouses-and-shelves.md) says under 6.3.
  - Order: step 3.
  - Drawing: `design-reference/draft/02-warehouse-manager/03-warehouse-detail/sheet.png`
  - Patterns: UI-01, UI-04, UI-05, UI-06, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Map`, `Plus`, `PackageOpen`, `CalendarClock`, `ShieldAlert`, `Grid3x3` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.4 **Screen 6.4 Zones, racks and shelves**, option 2. Placed on the floor. Build what [screens/06-warehouses-and-shelves.md](screens/06-warehouses-and-shelves.md) says under 6.4.
  - Order: step 3. Leave out the parts that wait for API-6-2; do not build them in this pass.
  - Drawing: `design-reference/draft/02-warehouse-manager/04-zones-racks-shelves/sheet.png`
  - Patterns: UI-06, UI-07, UI-08, UI-21, UI-22, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Trash2`, `Grid3x3` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`
  - Gaps: API-6-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 9. Module 7: Products

- [x] 9.1 **Screen 7.1 Product catalog**, option 2. Picture grid. Build what [screens/07-products.md](screens/07-products.md) says under 7.1.
  - Order: step 4. Leave out the parts that wait for API-7-1; do not build them in this pass.
  - Drawing: `design-reference/draft/02-warehouse-manager/06-products/sheet.png`
  - Patterns: UI-01, UI-02, UI-05, UI-06, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Search`, `Plus` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-7-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.2 **Screen 7.2 New product**, option 4. Side panel. Build what [screens/07-products.md](screens/07-products.md) says under 7.2.
  - Order: step 4.
  - Drawing: `design-reference/draft/02-warehouse-manager/07-new-product/sheet.png`
  - Patterns: UI-06, UI-07, UI-08, UI-17, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Barcode`, `Plus` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.3 **Screen 7.3 Product detail**, option 3. Stock over time. Build what [screens/07-products.md](screens/07-products.md) says under 7.3.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/08-product-detail/sheet.png`
  - Patterns: UI-01, UI-03, UI-06, UI-15, UI-20, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `ShoppingCart`, `Ellipsis`, `Pencil`, `CircleOff` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`
  - Gaps: API-7-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 10. Module 8: Suppliers

- [x] 10.1 **Screen 8.1 Suppliers**, option 3. Cards. Build what [screens/08-suppliers.md](screens/08-suppliers.md) says under 8.1.
  - Order: step 4.
  - Drawing: `design-reference/draft/04-suppliers/01-suppliers/sheet.png`
  - Patterns: UI-01, UI-02, UI-05, UI-06, UI-18, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Phone`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 10.2 **Screen 8.2 New supplier**, option 3. Quick panel. Build what [screens/08-suppliers.md](screens/08-suppliers.md) says under 8.2.
  - Order: step 4.
  - Drawing: `design-reference/draft/04-suppliers/02-new-supplier/sheet.png`
  - Patterns: UI-06, UI-07, UI-08, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `ChevronDown` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 10.3 **Screen 8.3 Supplier detail**, option 3. Promises on a time line. Build what [screens/08-suppliers.md](screens/08-suppliers.md) says under 8.3.
  - Order: step 4. Leave out the parts that wait for API-8-2; do not build them in this pass.
  - Drawing: `design-reference/draft/04-suppliers/03-supplier-detail/sheet.png`
  - Patterns: UI-01, UI-04, UI-05, UI-06, UI-08, UI-15, UI-20, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Phone`, `Plus`, `Send`, `Banknote` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`
  - Gaps: API-8-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 10.4 **Screen 8.4 Invite a supplier to the portal**, option 1. Small dialog. Build what [screens/08-suppliers.md](screens/08-suppliers.md) says under 8.4.
  - Order: step 4. Leave out the parts that wait for API-8-1; do not build them in this pass.
  - Drawing: `design-reference/draft/04-suppliers/04-invite-supplier/sheet.png`
  - Patterns: UI-06, UI-07, UI-10, UI-11, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `X`, `Copy`, `MessageCircle`, `MessageSquare` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`
  - Gaps: API-8-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 11. Module 9: Shops

- [x] 11.1 **Screen 9.1 Shops and dues**, option 3. Credit rings. Build what [screens/09-shops.md](screens/09-shops.md) says under 9.1.
  - Order: step 7.
  - Drawing: `design-reference/draft/05-shops/01-shops/sheet.png`
  - Patterns: UI-01, UI-02, UI-06, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.2 **Screen 9.2 New shop**, option 2. Shop front. Build what [screens/09-shops.md](screens/09-shops.md) says under 9.2.
  - Order: step 7.
  - Drawing: `design-reference/draft/05-shops/02-new-shop/sheet.png`
  - Patterns: UI-06, UI-07, UI-08, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `MapPin` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.3 **Screen 9.3 Shop detail**, option 2. Shop front. Build what [screens/09-shops.md](screens/09-shops.md) says under 9.3.
  - Order: step 7. Leave out the parts that wait for API-9-1; do not build them in this pass.
  - Drawing: `design-reference/draft/05-shops/03-shop-detail/sheet.png`
  - Patterns: UI-01, UI-06, UI-15, UI-19, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Banknote`, `Phone`, `Clock`, `Truck`, `UserRound`, `Pencil` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-9-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 11.4 **Screen 9.4 Credit limit and payment days**, option 4. Days on a calendar. Build what [screens/09-shops.md](screens/09-shops.md) says under 9.4.
  - Order: step 7.
  - Drawing: `design-reference/draft/05-shops/04-credit-terms/sheet.png`
  - Patterns: UI-06, UI-07, UI-10, UI-20, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `CalendarDays` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 12. Finish

- [ ] 12.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 12.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 12.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 12.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
