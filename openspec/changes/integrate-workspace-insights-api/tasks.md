## 1. Dashboard, tasks, alerts, reports

- [x] 1.1 Types from `dashboard.*.json`, `tasks.json`, `alerts.json`, `reports.json`
- [x] 1.2 Services + hooks; dashboard picks owner, manager or sales payload from `/me`
- [x] 1.3 Remove `dashboard.demo.ts` and `reports.demo.ts` (reports: period filter, monthly chart and top sellers are gone, the payload has no data for them; CSV download added)

## 2. Employees

- [x] 2.1 Rewrite `employees.types.ts` from `members.json` and `members.detail.json`
- [x] 2.2 Service + hooks for list, invite, resend, cancel, update, deactivate, reactivate (no detail read: the access dialog uses the list row, which carries every field of `members.detail.json`)
- [x] 2.3 Invite form sends `name`, `email`, `role`, `warehouseIds`, `canApprovePo`, `approvalLimitAmount?`, `isSalesRep`, `canAddShops`; handle `PLAN_LIMIT_REACHED`
- [x] 2.4 Remove `employees.demo.ts`

## 3. Settings, subscription, assistant

- [x] 3.1 Company settings read and update; subscription status and change plan
- [x] 3.2 AI assistant overview, history, presets and questions
- [x] 3.3 Remove `settings.demo.ts`

## 4. Data-mapping fixes

- [x] 4.1 Split the SR and add-shops toggles in `AccessFields.tsx` and `employee-access.ts` (F6)
- [x] 4.2 Remove supplier rows from the employees table (F20)
- [x] 4.3 Add `OWNER` to the member role type; the owner row has no edit or deactivate action
- [x] 4.4 Subscription page handles all five `subscription_status` values (PAST_DUE warns, ENDED and CANCELLED restrict)

## 5. Checks

- [x] 5.1 Check dashboard for owner, manager and sales rep `/me` files with mocks on
- [x] 5.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
