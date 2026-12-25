## ADDED Requirements

### Requirement: Role-specific dashboard from the backend
The dashboard SHALL load `GET /dashboard` for every role, and SHALL NOT use demo numbers.

#### Scenario: Sales rep opens the dashboard
- **WHEN** `/me` marks the user as a sales rep
- **THEN** the staff dashboard shows "New order" and the person's own open orders

#### Scenario: Dashboard fails to load
- **WHEN** the dashboard request returns 500
- **THEN** the page shows the error state with a retry action

### Requirement: Employees use the member contract
The employees page SHALL list, invite and update members with the backend field names and uppercase statuses.

#### Scenario: Seat limit reached
- **WHEN** an invite returns 409 because the plan is full
- **THEN** the dialog shows the message with a link to the subscription page

#### Scenario: Owner row
- **WHEN** `GET /members` returns a member with `role: OWNER`
- **THEN** the row shows the owner label and offers no edit or deactivate action

#### Scenario: Staff without permission
- **WHEN** a staff user opens the employees page
- **THEN** the page shows AccessDenied and no member request is sent

### Requirement: Staff permissions follow the API
The invitation SHALL send only `name`, `email`, `role`, `warehouseIds`, `canApprovePo` and `approvalLimitAmount`, because every staff member may sell and add shops. The team page SHALL NOT list suppliers as employees.

#### Scenario: Invite staff
- **WHEN** the owner invites a staff member
- **THEN** the form shows no sales or shop switch and the request holds neither `isSalesRep` nor `canAddShops`
