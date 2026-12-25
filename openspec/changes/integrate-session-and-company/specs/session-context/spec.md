## ADDED Requirements

### Requirement: Session from the backend
The company, platform and portal shells SHALL read the signed-in user, memberships, role, permissions, warehouses and active company from `GET /api/v1/me` and SHALL NOT use hard-coded session data.

#### Scenario: Manager with two companies
- **WHEN** a manager who belongs to two companies opens the workspace
- **THEN** the switcher lists both companies and the sidebar shows the items allowed for the manager role

#### Scenario: Not signed in
- **WHEN** `GET /me` returns 401
- **THEN** the user is sent to `/login` and no workspace data is shown

### Requirement: Company comes from the session
The frontend SHALL change the active company only through `POST /me/switch-company` and SHALL NOT send a company id or slug on business requests.

#### Scenario: Switching company
- **WHEN** the user picks another company in the switcher
- **THEN** the frontend calls `POST /me/switch-company`, clears cached data, and opens the start page of the role in `/workspace/<new slug>`

#### Scenario: URL slug for another company
- **WHEN** the user opens a URL whose slug belongs to a company they are a member of but is not active
- **THEN** the layout switches to that company before loading the page

#### Scenario: URL slug for a company the user does not belong to
- **WHEN** the slug matches no membership
- **THEN** the page shows not-found and makes no business request

### Requirement: Role and permission mapping
The frontend SHALL derive the UI role from the backend `role` (`OWNER`, `MANAGER`, `STAFF`) and `permissions` (`isSalesRep`, `canApprovePo`, `approvalLimitAmount`, `canAddShops`) in one mapper.

#### Scenario: Staff menu
- **WHEN** `/me` returns role `STAFF`
- **THEN** the menu shows both warehouse work and selling, hides management items, and `isSalesRep` makes no separate role, because the API sets it for every staff member

#### Scenario: Role without permission opens a page
- **WHEN** a staff user opens the employees URL directly
- **THEN** the page shows AccessDenied

### Requirement: Invitation acceptance
The frontend SHALL accept employee and supplier invitations through `POST /api/v1/invitations/lookup` and `POST /api/v1/invitations/accept`, keeping the token out of server logs and browser history.

#### Scenario: Valid invitation
- **WHEN** a signed-in user whose email matches the invitation opens the invite link and accepts
- **THEN** the frontend calls `accept`, removes the token from the URL, refetches `/me` and opens the new workspace

#### Scenario: Expired invitation
- **WHEN** `lookup` returns 410
- **THEN** the page says the invitation has expired and asks the user to request a new one

#### Scenario: Signed in with another email
- **WHEN** the signed-in email differs from the invited email
- **THEN** the page asks the user to sign out and sign in with the invited email, and `accept` is not called

### Requirement: Suspended company
The workspace SHALL show a blocked state and no business pages when the active company is suspended.

#### Scenario: Company suspended by the platform
- **WHEN** `/me` shows the active company as suspended
- **THEN** every workspace page shows the suspended notice and makes no business request
