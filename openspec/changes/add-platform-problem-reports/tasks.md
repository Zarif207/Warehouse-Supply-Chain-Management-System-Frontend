> Groups 1 to 3 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Reports list

- [x] 1.1 Types, status labels, service and hooks for `GET /platform/problem-reports` and the detail
- [x] 1.2 `/platform/problem-reports` table with status filter and paging
- [x] 1.3 Nav item "Problem reports"

## 2. Answering

- [x] 2.1 Commands: reply, start, solve
- [x] 2.2 `/platform/problem-reports/[reportId]` conversation, reply box, start and solve buttons

## 3. Checks

- [x] 3.1 Walk both pages with the platform-admin mock
- [x] 3.2 Run lint, tsc and build

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 4. Contract alignment

- [ ] 4.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [ ] 4.2 Use the three statuses of the PRD and the calls of API-19-4

## 5. Module 19: StockFlow admin

- [ ] 5.1 **Screen 19.6 Problem reports**, option 4. The open one first. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.6.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/06-problem-reports/sheet.png`
  - Patterns: UI-04, UI-05, UI-06, UI-07, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Send`, `Check`, `Image` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `BaseImage`
  - Gaps: API-19-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 5.2 **Screen 19.7 Problem report detail**, option 2. Large picture. Build what [screens/19-stockflow-admin.md](screens/19-stockflow-admin.md) says under 19.7.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/06-platform-admin/07-problem-report/sheet.png`
  - Patterns: UI-05, UI-06, UI-14, UI-15, UI-18, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Send`, `Check`, `Image`, `ChevronLeft` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `ShowIf`, `BaseButton`, `BaseImage`, `SmoothResizeWrapper`
  - Gaps: API-19-4 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 6. Finish

- [ ] 6.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 6.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 6.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 6.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
