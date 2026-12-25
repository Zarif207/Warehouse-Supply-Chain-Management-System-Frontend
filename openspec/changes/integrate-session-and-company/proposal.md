## Why

The workspace shell reads a hard-coded session (`workspace-session.ts`: one "Demo Company", a fixed role) and the login, forgot-password and register-company pages submit nowhere. Every other page needs the real user, role, permissions, warehouses and active company before it can call the backend, so this comes right after the API client.

## What Changes

- Replace `workspace-session.ts` with `GET /api/v1/me` (shape in `mock-data/api/me.*.json`: `user`, `memberships[{ company{id,name,slug}, role, permissions, warehouses }]`, `supplierCompanies`, `activeCompanyId`).
- Map backend roles `OWNER | MANAGER | STAFF` (+ `permissions.isSalesRep`) to the existing `TWorkspaceRole` labels in one place; platform admin comes from `user.isPlatformAdmin`.
- Company switcher calls `POST /me/switch-company` and then navigates to `/workspace/[slug]`. The slug in the URL is only for display: when it differs from `activeCompanyId`, the layout switches company first. No request sends a company id or slug.
- Connect login, logout, forgot-password and register-company to Better Auth under `/api/v1/auth/*` (cookie session); guards in the `(company)`, `(platform)` and `(portal)` layouts redirect by session and role.
- Add an invitation landing page: the invite link carries the token in the URL fragment; the page calls `POST /api/v1/invitations/lookup` (safe validity and expiry only), asks the user to sign in or register with the invited email, then calls `POST /api/v1/invitations/accept` and removes the token from browser history. An expired invitation (410) and an unknown one (404) have their own states. Employee and supplier invitations both use it.
- A suspended company (`company.status` is `SUSPENDED`) shows a blocked workspace instead of business pages.
- The topbar has no unread count: there is no such endpoint, and alerts have their own page (17.5, API-17-2).

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 15 of the 99:

- **Module 1, Shared layout:** 1.1 App shell; 1.2 Data table; 1.3 Form; 1.4 Empty, loading, error and not allowed
- **Module 2, Sign up and log in:** 2.1 Sign up; 2.2 Verify email; 2.3 Log in; 2.4 Forgot password; 2.5 Reset password; 2.6 Choose a workspace; 2.7 Accept an invitation
- **Module 3, Company setup:** 3.1 Create company; 3.2 Set up the first warehouse; 3.3 Trial started and setup checklist; 3.4 Opening stock and dues

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- Backend state on 2026-12-25: the backend publishes `openapi.json` with 85 endpoints. The table "Corrections to the older plan text" in design.md lists where this change differed; missing endpoints are in `docs/planning/missing-apis.md`. Mock data is a switch for development only.
- Mismatch to resolve: frontend roles are lowercase labels (`owner`, `manager`, `staff`, sales rep as a role); backend sends uppercase roles and SR as a permission flag.
- The auth endpoint names are fixed in openapi.json.
- Files: `src/modules/company/workspace-shell/*`, `src/app/(company)/layout.tsx`, `(platform)` and `(portal)` layouts, `(public)/login`, `forgot-password`, `register-company`.
