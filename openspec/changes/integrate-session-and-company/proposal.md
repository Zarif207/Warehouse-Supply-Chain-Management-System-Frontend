## Why

The workspace shell reads a hard-coded session (`workspace-session.ts`: one "Demo Company", a fixed role) and the login, forgot-password and register-company pages submit nowhere. Every other page needs the real user, role, permissions, warehouses and active company before it can call the backend, so this comes right after the API client.

## What Changes

- Replace `workspace-session.ts` with `GET /api/v1/me` (shape in `mock-data/api/me.*.json`: `user`, `memberships[{ company{id,name,slug}, role, permissions, warehouses }]`, `supplierCompanies`, `activeCompanyId`).
- Map backend roles `OWNER | MANAGER | STAFF` (+ `permissions.isSalesRep`) to the existing `TWorkspaceRole` labels in one place; platform admin comes from `user.isPlatformAdmin`.
- Company switcher calls `POST /me/switch-company` and then navigates to `/workspace/[slug]`. The slug in the URL is only for display: when it differs from `activeCompanyId`, the layout switches company first. No request sends a company id or slug.
- Connect login, logout, forgot-password and register-company to Better Auth under `/api/auth/*` (cookie session); guards in the `(company)`, `(platform)` and `(portal)` layouts redirect by session and role.
- Add an invitation landing page: the invite link carries the token in the URL fragment; the page calls `POST /api/v1/invitations/lookup` (safe validity and expiry only), asks the user to sign in or register with the invited email, then calls `POST /api/v1/invitations/accept` and removes the token from browser history. `INVITATION_EXPIRED` (409) and a safe 404 have their own states. Employee and supplier invitations both use it (backend plan F10, DM-18 Proposed, Q4 open).
- A suspended company (`company.status`, data-mapping G11) shows a blocked workspace instead of business pages.
- Topbar bell reads `GET /notifications/unread-count`.

## Impact

- Timing: as of 2026-12-20 every backend foundation plan (F01-F16, apart from project setup) and every business plan (B01-B32) is still Pending with no owner. Expect this change to run on `mock-data/` for a long time; the real API is switched on one module at a time when its B plan ships.
- Backend plans: B01 authentication, B02 company workspaces, F10, F11. Not built yet; `/api/auth/*` has no mock data, so login stays a stub behind the mock switch until B01 ships.
- Mismatch to resolve: frontend roles are lowercase labels (`owner`, `manager`, `staff`, sales rep as a role); backend sends uppercase roles and SR as a permission flag.
- Open question for the team: auth endpoint names depend on the Better Auth version (backend DM-33 is still Pending).
- Files: `src/modules/company/workspace-shell/*`, `src/app/(company)/layout.tsx`, `(platform)` and `(portal)` layouts, `(public)/login`, `forgot-password`, `register-company`.
