> Groups 1 to 5 are history: they name endpoints of the draft contract and some do not exist in openapi.json. The table in design.md says what is true; the later groups correct the code.

## 1. Session data

- [x] 1.1 Add `src/types/session/me.types.ts` from `mock-data/api/me.*.json` with a Zod schema
- [x] 1.2 Add `session.service.ts` (`getMe`, `switchCompany`, `getUnreadCount`) and hooks
- [x] 1.3 Add one role mapper from `role` + `permissions` to the UI role and nav visibility

## 2. Workspace shell

- [x] 2.1 Replace `workspace-session.ts` with `useMe()` in the shell, sidebar and topbar
- [x] 2.2 Company switcher calls `switchCompany`, clears the query cache, then routes to the new slug
- [x] 2.3 Layout reconciles the URL slug with `activeCompanyId`; unknown slug shows not-found
- [x] 2.4 Topbar bell uses `getUnreadCount`; delete `workspace-session.ts`

## 3. Auth pages and guards

- [x] 3.1 Login, logout and forgot-password call `/api/auth/*` through the client (stub while B01 is not built)
- [x] 3.2 Register-company submits the owner registration flow agreed in B01/B02
- [x] 3.3 Guards: no session -> `/login`; not a member -> AccessDenied; platform pages need `isPlatformAdmin`; portal needs `supplierCompanies`

## 4. Invitations

- [x] 4.1 Add the public invitation route; read the token from the URL fragment and clear it with `history.replaceState`
- [x] 4.2 Service + hooks for `invitations/lookup` and `invitations/accept`; mock with a local fixture because `mock-data` has none
- [x] 4.3 States: valid, expired (`INVITATION_EXPIRED`), invalid (404), signed in with another email
- [x] 4.4 After accept, refetch `/me` and open the new workspace or the supplier portal

## 5. Checks

- [x] 5.1 Try every `me.*.json` file (owner, manager, two companies, staff, sales rep, supplier, platform admin) with mocks on
- [x] 5.2 Run `npm run lint` and `npm run build`

<!-- chosen screens -->

> Order and scope: [priority-plan.md](../../../docs/planning/priority-plan.md) decides which screen comes now and which comes later. Do the contract tasks only for the endpoints of the current step.

The groups above were built against the draft contract and earlier drawings. Their ticks stay. The groups below bring the code to `openapi.json` and to the chosen designs of 2026-12-25. Read [design.md](design.md) first.

## 6. Contract alignment

- [x] 6.1 Compare the types, services and hooks of this change with openapi.json and correct every name, enum and paging style that differs; the table "Corrections to the older plan text" in design.md lists the known ones
- [x] 6.2 Move the auth calls to `/api/v1/auth/*`; replace the login stub with the real calls
- [x] 6.3 Handle an expired invitation as 410 and remove the unread count from the bell
- [x] 6.4 Finish 3.2 with `POST /auth/sign-up/email`, then `POST /companies` (screens 2.1, 2.2 and 3.1)

## 7. Module 1: Shared layout

- [x] 7.1 **Screen 1.1 App shell**, option 2. Dark rail and a section panel. Build what [screens/01-shared-layout.md](screens/01-shared-layout.md) says under 1.1.
  - Order: step 1. Leave out the parts that wait for API-5-2, API-17-2; do not build them in this pass.
  - Drawing: `design-reference/draft/_shell/00-app-shell/sheet.png`
  - Patterns: UI-06, UI-13, UI-21, UI-26, UI-27, UI-28 in `docs/planning/ui-references.md`. Icons: `House`, `ShoppingCart`, `Store`, `Package`, `Building2`, `ChartColumn`, `ListChecks`, `Bell`, `CircleHelp`, `Sparkles`, `Warehouse`, `LogOut` from lucide-react; no icon file.
  - Shared components: `ShowIf`, `BaseButton`, `CustomSuspense`
  - Gaps: API-5-2, API-17-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.2 **Screen 1.2 Data table**, option 1. Card table with chips. Build what [screens/01-shared-layout.md](screens/01-shared-layout.md) says under 1.2.
  - Order: step 1.
  - Drawing: `design-reference/draft/_shell/01-data-table/sheet.png`
  - Patterns: UI-01, UI-02, UI-03, UI-05, UI-06, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Search`, `ChevronLeft`, `ChevronRight`, `ArrowUpDown`, `Plus` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.3 **Screen 1.3 Form**, option 3. Dialog and 4. Side panel. Build what [screens/01-shared-layout.md](screens/01-shared-layout.md) says under 1.3.
  - Order: step 1.
  - Drawing: `design-reference/draft/_shell/02-form/sheet.png`
  - Patterns: UI-06, UI-07, UI-08, UI-10, UI-11, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `X`, `ArrowLeft` from lucide-react; no icon file.
  - Shared components: `Drawer`, `MultipageModal`, `SmoothResizeWrapper`, `BaseButton`, `ShowIf`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 7.4 **Screen 1.4 Empty, loading, error and not allowed**, option 1. Centred and friendly. Build what [screens/01-shared-layout.md](screens/01-shared-layout.md) says under 1.4.
  - Order: step 1.
  - Drawing: `design-reference/draft/_shell/03-states/sheet.png`
  - Patterns: UI-06, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Inbox`, `CloudOff`, `Lock`, `SearchX`, `RotateCw` from lucide-react; no icon file.
  - Shared components: `CustomSuspense`, `NoResultFoundWrapper`, `BaseButton`, `ShowIf`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 8. Module 2: Sign up and log in

- [x] 8.1 **Screen 2.1 Sign up**, option 3. Warehouse picture and live rules. Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.1.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/01-register/sheet.png`
  - Patterns: UI-06, UI-07, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `Check`, `Eye`, `EyeOff` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `BaseImage`, `SmoothResizeWrapper`, `ShowIf`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.2 **Screen 2.2 Verify email**, option 2. The address in a box. Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.2.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/02-verify-email/sheet.png`
  - Patterns: UI-06, UI-07, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `MailCheck`, `Pencil` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.3 **Screen 2.3 Log in**, option 1. Plain form beside the yard ("Welcome back"). Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.3.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/03-log-in/sheet.png`
  - Patterns: UI-06, UI-07, UI-17, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `Eye`, `EyeOff` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.4 **Screen 2.4 Forgot password**, option 1. One field beside the yard. Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.4.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/04-forgot-password/sheet.png`
  - Patterns: UI-06, UI-07, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `ArrowLeft`, `MailCheck` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.5 **Screen 2.5 Reset password**, option 3. Rules that tick, with an error. Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.5.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/05-reset-password/sheet.png`
  - Patterns: UI-06, UI-07, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `Check`, `Eye`, `EyeOff` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.6 **Screen 2.6 Choose a workspace**, option 4. A menu, not a page. Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.6.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/09-choose-workspace/sheet.png`
  - Patterns: UI-06, UI-13, UI-18, UI-21, UI-27, UI-28 in `docs/planning/ui-references.md`. Icons: `ChevronsUpDown`, `Check`, `Plus`, `LogOut`, `Search` from lucide-react; no icon file.
  - Shared components: `ShowIf`, `BaseButton`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 8.7 **Screen 2.7 Accept an invitation**, option 3. Ask first, then split. Build what [screens/02-sign-up-and-log-in.md](screens/02-sign-up-and-log-in.md) says under 2.7.
  - Order: step 3.
  - Drawing: `design-reference/draft/01-company/13-accept-invitation/sheet.png`
  - Patterns: UI-06, UI-07, UI-15, UI-18, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `Building2`, `ArrowRight` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `CustomSuspense`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 9. Module 3: Company setup

- [x] 9.1 **Screen 3.1 Create company**, option 3. The trial on a dark panel. Build what [screens/03-company-setup.md](screens/03-company-setup.md) says under 3.1.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/06-create-company/sheet.png`
  - Patterns: UI-06, UI-07, UI-11, UI-21, UI-27, UI-29 in `docs/planning/ui-references.md`. Icons: `Warehouse`, `ClipboardCheck`, `Truck`, `ReceiptText` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `SmoothResizeWrapper`, `ShowIf`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.2 **Screen 3.2 Set up the first warehouse**, option 3. Pick a size. Build what [screens/03-company-setup.md](screens/03-company-setup.md) says under 3.2.
  - Order: step 2.
  - Drawing: `design-reference/draft/01-company/07-first-warehouse/sheet.png`
  - Patterns: UI-06, UI-07, UI-17, UI-21, UI-22, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `MapPin` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: none. Every value comes from an endpoint in openapi.json. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [x] 9.3 **Screen 3.3 Trial started and setup checklist**, option 1. Five-step checklist. Build what [screens/03-company-setup.md](screens/03-company-setup.md) says under 3.3.
  - Order: step 2. Leave out the parts that wait for API-5-2; do not build them in this pass.
  - Drawing: `design-reference/draft/01-company/08-trial-started/sheet.png`
  - Patterns: UI-01, UI-06, UI-19, UI-21, UI-23, UI-27 in `docs/planning/ui-references.md`. Icons: `Check`, `ArrowRight` from lucide-react; no icon file.
  - Shared components: `BaseButton`, `CustomSuspense`, `ShowIf`
  - Gaps: API-5-2 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.
- [ ] 9.4 **Screen 3.4 Opening stock and dues**, option 4. Three lists, three totals. Build what [screens/03-company-setup.md](screens/03-company-setup.md) says under 3.4.
  - Order: later. Do not start before the ten steps of the priority plan are done.
  - Drawing: `design-reference/draft/01-company/17-opening-balances/sheet.png`
  - Patterns: UI-01, UI-06, UI-08, UI-09, UI-16, UI-21, UI-27 in `docs/planning/ui-references.md`. Icons: `Plus`, `Pencil`, `Trash2` from lucide-react; no icon file.
  - Shared components: `Drawer`, `BaseButton`, `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `SmoothResizeWrapper`
  - Gaps: API-3-1 in `docs/planning/missing-apis.md`. Check openapi.json first; if the endpoint is missing, build that entry in the backend repo, update openapi.json, then connect the UI. No fake data in production.
  - Use the better-ui, impeccable and frontend-design skills to polish, so it does not look AI generated. They do not change the chosen layout.
  - Done when: compared side by side with the drawing at 390, 768 and 1440px, all four states seen, and `npm run lint`, `npx tsc --noEmit` and `npm run build` pass.

## 10. Finish

- [ ] 10.1 Remove the demo files, mock branches and screens that the new ones replaced; search for leftovers
- [ ] 10.2 Delete every entry of `docs/planning/missing-apis.md` that is now in openapi.json, and record new contracts in `.ai/memory/backend-sync.md`
- [ ] 10.3 Switch the company and sign in as another person: no value of the former context shows
- [ ] 10.4 Run `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm run ai:check`
