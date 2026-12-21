## ADDED Requirements

### Requirement: Role-specific dashboard from the backend
The dashboard SHALL load `GET /dashboard` for owners and managers and `GET /dashboard/sales` for sales reps, and SHALL NOT use demo numbers.

#### Scenario: Sales rep opens the dashboard
- **WHEN** `/me` marks the user as a sales rep
- **THEN** the dashboard loads `/dashboard/sales` and shows only sales widgets

#### Scenario: Dashboard fails to load
- **WHEN** the dashboard request returns 500
- **THEN** the page shows the error state with a retry action

### Requirement: Employees use the member contract
The employees page SHALL list, invite and update members with the backend field names and uppercase statuses.

#### Scenario: Seat limit reached
- **WHEN** an invite returns 409 `PLAN_LIMIT_REACHED`
- **THEN** the dialog shows the message with a link to the subscription page

#### Scenario: Owner row
- **WHEN** `GET /members` returns a member with `role: OWNER`
- **THEN** the row shows the owner label and offers no edit or deactivate action

#### Scenario: Manager without permission
- **WHEN** a staff user calls the employees page
- **THEN** the page shows AccessDenied and no member request is sent

### Requirement: Separate sales and shop permissions
The employee access form SHALL offer "Sales rep" and "Can add shops" as separate settings and SHALL NOT list suppliers as employees.

#### Scenario: Make someone a sales rep only
- **WHEN** the owner turns on "Sales rep" and leaves "Can add shops" off
- **THEN** the update sends `isSalesRep: true` and `canAddShops: false`
