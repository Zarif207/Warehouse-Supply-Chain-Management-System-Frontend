## 1. Platform admin

- [ ] 1.1 Types from `platform.*.json`
- [ ] 1.2 Services + hooks for dashboard, companies (suspend, reactivate), plans, settings, health, problem reports
- [ ] 1.3 Remove `companies.demo.ts`, `platform-dashboard.demo.ts`, `plans.demo.ts`, `system-health.demo.ts`

## 2. Supplier portal

- [ ] 2.1 Types from `portal.*.json`
- [ ] 2.2 Services + hooks for companies, dashboard, purchase orders, payables
- [ ] 2.3 Company picker for suppliers linked to several companies; remove `portal.demo.ts`

## 3. Public pricing

- [ ] 3.1 Pricing and landing plan cards read `GET /plans`; remove `shared/plans/plans.demo.ts`

## 4. Data-mapping fixes

- [ ] 4.1 Portal PO accept uses one promised date (F13)
- [ ] 4.2 Fix pricing copy for transfers and the AI limit (F15)
- [ ] 4.3 Company status shows only `ACTIVE` or `SUSPENDED`; show an ended trial or plan from `subscriptionStatus`
- [ ] 4.4 Plan cards key on `code` and format `monthlyPrice` with `money.ts`

## 5. Checks

- [ ] 5.1 Check with `me.platform-admin.json` and `me.supplier.json` with mocks on
- [ ] 5.2 Run `npm run lint` and `npm run build`
