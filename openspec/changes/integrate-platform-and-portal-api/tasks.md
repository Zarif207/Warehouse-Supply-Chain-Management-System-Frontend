> Groups 1 to 5 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Platform admin

- [x] 1.1 Types from `platform.*.json`
- [x] 1.2 Services + hooks for dashboard, companies (suspend, reactivate), plans, settings, health (no problem-report list: the platform has no page for it, the dashboard shows the open count)
- [x] 1.3 Remove `companies.demo.ts`, `platform-dashboard.demo.ts`, `plans.demo.ts`, `system-health.demo.ts`

## 2. Supplier portal

- [x] 2.1 Types from `portal.*.json`
- [x] 2.2 Services + hooks for companies, dashboard, purchase orders, payables
- [x] 2.3 Company picker for suppliers linked to several companies; remove `portal.demo.ts`

## 3. Public pricing

- [x] 3.1 Pricing and landing plan cards read `GET /plans`; remove `shared/plans/plans.demo.ts`

## 4. Data-mapping fixes

- [x] 4.1 Portal PO accept uses one promised date (F13); the date change is its own `PATCH .../promised-date`
- [x] 4.2 Fix pricing copy for transfers and the AI limit (F15)
- [x] 4.3 Company status shows only `ACTIVE` or `SUSPENDED`; show an ended trial or plan from `subscriptionStatus`
- [x] 4.4 Plan cards key on `code` and format `monthlyPrice` with `money.ts`

## 5. Checks

- [x] 5.1 Check with `me.platform-admin.json` and `me.supplier.json` with mocks on
- [x] 5.2 Run `npm run lint` and `npm run build`

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 6. Contract alignment

- [ ] 6.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 6.2 Choose the supplier company from `GET /me` and `POST /me/switch-company`; remove the portal companies and payables calls
- [ ] 6.3 Read system health from the two health endpoints
- [ ] 6.4 Keep the pricing page without prices from fake data in production until API-5-3 exists

## 7. Module 18: Supplier portal

- [x] 7.1 **Screen 18.1 Supplier accepts the invitation**, option 1. Log in and accept. Build what [screens/18-supplier-portal.md](screens/18-supplier-portal.md) says under 18.1.
  - Order: step 4.
  - Drawing: `design-reference/draft/04-suppliers/05-accept-portal-invitation/sheet.png`
  - Patterns: UI-06, UI-07, UI-18, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `ArrowRight` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `CustomSuspense`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.2 **Screen 18.2 Portal home and company picker**, option 1. Numbers and the open question. Build what [screens/18-supplier-portal.md](screens/18-supplier-portal.md) says under 18.2.
  - Order: step 5.
  - Drawing: `design-reference/draft/04-suppliers/06-portal-dashboard/sheet.png`
  - Patterns: UI-04, UI-05, UI-06, UI-13, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `X`, `ChevronRight` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.3 **Screen 18.3 Portal: purchase orders**, option 2. Where each order is. Build what [screens/18-supplier-portal.md](screens/18-supplier-portal.md) says under 18.3.
  - Order: step 5. Leave out the parts that wait for API-18-1; do not build them in this pass.
  - Drawing: `design-reference/draft/04-suppliers/07-portal-orders/sheet.png`
  - Patterns: UI-02, UI-05, UI-06, UI-08, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Send`, `Check`, `Truck`, `PackageCheck`, `CalendarDays` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`
  - Gaps: API-18-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.4 **Screen 18.4 Portal: accept or decline an order**, option 2. Yes or no. Build what [screens/18-supplier-portal.md](screens/18-supplier-portal.md) says under 18.4.
  - Order: step 5. Leave out the parts that wait for API-18-1; do not build them in this pass.
  - Drawing: `design-reference/draft/04-suppliers/08-answer-order/sheet.png`
  - Patterns: UI-06, UI-10, UI-16, UI-17, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `X`, `CalendarDays` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`, `MultipageModal`
  - Gaps: API-18-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.5 **Screen 18.5 Portal: what arrived**, option 4. The receipt. Build what [screens/18-supplier-portal.md](screens/18-supplier-portal.md) says under 18.5.
  - Order: step 6.
  - Drawing: `design-reference/draft/04-suppliers/09-order-result/sheet.png`
  - Patterns: UI-06, UI-15, UI-16, UI-21, UI-24, UI-27 in `docs/planning/ui-references.md`. Icons: `Printer` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 7.6 **Screen 18.6 Portal: money owed and payments**, option 2. One large number. Build what [screens/18-supplier-portal.md](screens/18-supplier-portal.md) says under 18.6.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/04-suppliers/10-portal-payments/sheet.png`
  - Patterns: UI-03, UI-04, UI-06, UI-15, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Banknote`, `ChevronRight` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-18-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 8. Module 19: StockFlow admin

- [ ] 8.1 **Screen 19.1 Platform dashboard**, option 4. The street. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.1.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/01-platform-dashboard/sheet.png`
  - Patterns: UI-04, UI-05, UI-06, UI-20, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Building2`, `ChevronRight` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-19-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.2 **Screen 19.2 Companies**, option 4. Room in the plan. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.2.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/02-companies/sheet.png`
  - Patterns: UI-01, UI-02, UI-05, UI-06, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Warehouse`, `UserRound`, `Search` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.3 **Screen 19.3 Company detail: suspend or reactivate**, option 2. Careful window. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.3.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/03-suspend-company/sheet.png`
  - Patterns: UI-06, UI-08, UI-10, UI-15, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Lock`, `LockOpen`, `Mail` from lucide-react; no icon file.
  - Shared components: `Drawer`, `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-19-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.4 **Screen 19.4 Plans**, option 2. Side by side. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.4.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/04-plans/sheet.png`
  - Patterns: UI-03, UI-06, UI-07, UI-18, UI-21, UI-22, UI-27 in `docs/planning/ui-references.md`. Icons: `Pencil` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `SmoothResizeWrapper`
  - Gaps: API-5-3, API-19-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.5 **Screen 19.5 Subscriptions and trials**, option 2. Time line. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.5.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/05-subscriptions/sheet.png`
  - Patterns: UI-05, UI-06, UI-18, UI-20, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `CalendarDays` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`
  - Gaps: API-19-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.6 **Screen 19.8 System health and trial length**, option 2. One clear answer. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.8.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/08-health-and-settings/sheet.png`
  - Patterns: UI-04, UI-05, UI-06, UI-07, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `X`, `RotateCw` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`
  - Gaps: API-19-5 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 9. Finish

- [ ] 9.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 9.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 9.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 9.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
