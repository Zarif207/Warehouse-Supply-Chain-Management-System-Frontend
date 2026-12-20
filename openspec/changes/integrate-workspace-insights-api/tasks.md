## 1. Dashboard, tasks, alerts, reports

- [ ] 1.1 Types from `dashboard.*.json`, `tasks.json`, `alerts.json`, `reports.json`
- [ ] 1.2 Services + hooks; dashboard picks owner, manager or sales payload from `/me`
- [ ] 1.3 Remove `dashboard.demo.ts` and `reports.demo.ts`

## 2. Employees

- [ ] 2.1 Rewrite `employees.types.ts` from `members.json` and `members.detail.json`
- [ ] 2.2 Service + hooks for list, detail, invite, resend, cancel, update, deactivate, reactivate
- [ ] 2.3 Invite form sends `name`, `email`, `role`, `warehouseIds`, `canApprovePo`, `approvalLimitAmount?`, `isSalesRep`, `canAddShops`; handle `PLAN_LIMIT_REACHED`
- [ ] 2.4 Remove `employees.demo.ts`

## 3. Settings, subscription, assistant

- [ ] 3.1 Company settings read and update; subscription status and change plan
- [ ] 3.2 AI assistant overview, history, presets and questions
- [ ] 3.3 Remove `settings.demo.ts`

## 4. Data-mapping fixes

- [ ] 4.1 Split the SR and add-shops toggles in `AccessFields.tsx` and `employee-access.ts` (F6)
- [ ] 4.2 Remove supplier rows from the employees table (F20)
- [ ] 4.3 Add `OWNER` to the member role type; the owner row has no edit or deactivate action
- [ ] 4.4 Subscription page handles all five `subscription_status` values

## 5. Checks

- [ ] 5.1 Check dashboard for owner, manager and sales rep `/me` files with mocks on
- [ ] 5.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
