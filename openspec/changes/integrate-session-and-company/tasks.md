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
- [ ] 3.2 Register-company submits the owner registration flow agreed in B01/B02
- [x] 3.3 Guards: no session -> `/login`; not a member -> AccessDenied; platform pages need `isPlatformAdmin`; portal needs `supplierCompanies`

## 4. Invitations

- [x] 4.1 Add the public invitation route; read the token from the URL fragment and clear it with `history.replaceState`
- [x] 4.2 Service + hooks for `invitations/lookup` and `invitations/accept`; mock with a local fixture because `mock-data` has none
- [x] 4.3 States: valid, expired (`INVITATION_EXPIRED`), invalid (404), signed in with another email
- [x] 4.4 After accept, refetch `/me` and open the new workspace or the supplier portal

## 5. Checks

- [x] 5.1 Try every `me.*.json` file (owner, manager, two companies, staff, sales rep, supplier, platform admin) with mocks on
- [x] 5.2 Run `npm run lint` and `npm run build`
