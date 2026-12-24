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
