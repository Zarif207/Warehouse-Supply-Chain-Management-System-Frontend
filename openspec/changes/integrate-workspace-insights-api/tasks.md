> Groups 1 to 5 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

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

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 6. Contract alignment

- [ ] 6.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 6.2 Read every dashboard from `GET /dashboard` and remove the sales variant
- [ ] 6.3 Keep member actions, settings, plans, alerts, reports and the assistant off in production until their entries exist
- [x] 6.4 Remove `isSalesRep` and `canAddShops` from the invitation form and request: the API refuses them with 422 (needed in step 3)

## 7. Module 4: Team and access

- [x] 7.1 **Screen 4.1 Team members**, option 3. List and profile. Build what [screens/04-team-and-access.md](screens/04-team-and-access.md) says under 4.1.
  - Order: step 3. Leave out the parts that wait for API-4-1; do not build them in this pass.
  - Drawing: `design-reference/draft/01-company/10-team-members/sheet.png`
  - Patterns: UI-04, UI-05, UI-06, UI-14, UI-15, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `UserPlus`, `Search`, `Check` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-4-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.2 **Screen 4.2 Invite a team member**, option 1. One dialog. Build what [screens/04-team-and-access.md](screens/04-team-and-access.md) says under 4.2.
  - Order: step 3.
  - Drawing: `design-reference/draft/01-company/11-invite-member/sheet.png`
  - Patterns: UI-06, UI-07, UI-11, UI-17, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `UserPlus` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.3 **Screen 4.3 Invitation link and resend**, option 1. Success dialog with the link. Build what [screens/04-team-and-access.md](screens/04-team-and-access.md) says under 4.3.
  - Order: step 3.
  - Drawing: `design-reference/draft/01-company/12-invitation-link/sheet.png`
  - Patterns: UI-06, UI-11, UI-12, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Copy`, `Check`, `MessageCircle`, `MessageSquare` from lucide-react; no icon file.
  - Shared components: `MultipageModal`, `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 7.4 **Screen 4.4 Member access and roles**, option 1. Side panel on the team list. Build what [screens/04-team-and-access.md](screens/04-team-and-access.md) says under 4.4.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/01-company/14-member-access/sheet.png`
  - Patterns: UI-06, UI-08, UI-10, UI-17, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `ShieldOff` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-4-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 8. Module 5: Settings, plan and help

- [ ] 8.1 **Screen 5.1 Company settings**, option 1. Label left, fields right. Build what [screens/05-settings-plan-and-help.md](screens/05-settings-plan-and-help.md) says under 5.1.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/01-company/15-company-settings/sheet.png`
  - Patterns: UI-01, UI-06, UI-07, UI-21, UI-22, UI-27 in `docs/planning/ui-references.md`. Icons: `Lock` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: API-5-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.2 **Screen 5.2 Plan and trial**, option 4. The 30 days as a calendar. Build what [screens/05-settings-plan-and-help.md](screens/05-settings-plan-and-help.md) says under 5.2.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/01-company/16-plan-and-trial/sheet.png`
  - Patterns: UI-01, UI-04, UI-06, UI-10, UI-17, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `CalendarDays` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `BaseButton`, `ShowIf`, `MultipageModal`
  - Gaps: API-5-2, API-5-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 8.3 **Screen 5.3 Help and report a problem**, option 3. Panel on the page you are on. Build what [screens/05-settings-plan-and-help.md](screens/05-settings-plan-and-help.md) says under 5.3.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/01-company/18-help/sheet.png`
  - Patterns: UI-05, UI-06, UI-07, UI-08, UI-15, UI-16, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `CircleHelp`, `ImagePlus`, `Send`, `ChevronDown` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `BaseImage`
  - Gaps: API-5-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 9. Module 17: Dashboards, tasks and reports

- [ ] 9.1 **Screen 17.1 Owner dashboard**, option 1. Totals, chart, waiting. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.1.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/15-owner-dashboard/sheet.png`
  - Patterns: UI-03, UI-04, UI-06, UI-18, UI-20, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `ArrowDownLeft`, `ArrowUpRight`, `TriangleAlert` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.2 **Screen 17.2 Manager dashboard**, option Same structure as 17.1. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.2.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/16-manager-dashboard/sheet.png`
  - Patterns: UI-03, UI-04, UI-06, UI-18, UI-20, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `ArrowDownLeft`, `ArrowUpRight`, `TriangleAlert` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.3 **Screen 17.3 Staff home**, option 1. Do this next. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.3.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/03-warehouse-staff/01-staff-home/sheet.png`, `design-reference/draft/03-warehouse-staff/01-staff-home/sheet-mobile.png`
  - Patterns: UI-04, UI-06, UI-21, UI-23, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `Inbox`, `ListChecks`, `Truck`, `ShoppingCart`, `ChevronRight` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-17-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.4 **Screen 17.4 My tasks**, option 2. Three columns. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.4.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/03-warehouse-staff/02-my-tasks/sheet.png`, `design-reference/draft/03-warehouse-staff/02-my-tasks/sheet-mobile.png`
  - Patterns: UI-05, UI-06, UI-16, UI-21, UI-25, UI-26, UI-27 in `docs/planning/ui-references.md`. Icons: `GripVertical`, `Truck`, `ListChecks`, `PackageOpen`, `ClipboardCheck` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-16-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.5 **Screen 17.5 Alerts**, option 2. Now, this week, later. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.5.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/24-alerts/sheet.png`
  - Patterns: UI-01, UI-04, UI-05, UI-06, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `TriangleAlert`, `CalendarClock`, `Truck`, `Store`, `ShoppingCart`, `Phone` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-17-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.6 **Screen 17.6 Reports**, option 1. One page of charts. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.6.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/25-reports/sheet.png`
  - Patterns: UI-01, UI-03, UI-06, UI-20, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `CalendarDays` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: API-17-3 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.7 **Screen 17.7 Activity history**, option 1. Sentences. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.7.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/26-activity/sheet.png`
  - Patterns: UI-02, UI-06, UI-08, UI-18, UI-19, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Search`, `SlidersHorizontal` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `Drawer`
  - Gaps: API-17-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.8 **Screen 17.8 AI assistant**, option 3. Beside the work. Build what [screens/17-dashboards-tasks-and-reports.md](screens/17-dashboards-tasks-and-reports.md) says under 17.8.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/02-warehouse-manager/27-ai-assistant/sheet.png`
  - Patterns: UI-06, UI-08, UI-09, UI-15, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Sparkles`, `Send`, `ArrowRight`, `Info` from lucide-react; no icon file.
  - Shared components: `Drawer`, `SmoothResizeWrapper`, `CustomSuspense`, `ShowIf`, `BaseButton`
  - Gaps: API-17-5 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 10. Finish

- [ ] 10.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 10.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 10.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 10.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
