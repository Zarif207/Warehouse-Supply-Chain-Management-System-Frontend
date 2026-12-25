## ADDED Requirements

### Requirement: Platform pages require a platform admin
Platform pages SHALL load data from `/platform/*` and the health endpoints and SHALL be shown only when `/me` returns `user.isPlatformAdmin: true`.

#### Scenario: Suspend a company
- **WHEN** a platform admin suspends a company
- **THEN** the suspend call of API-19-1 is sent and the row shows the new status

#### Scenario: Company whose trial ended
- **WHEN** a company has `status: ACTIVE` and `subscriptionStatus: ENDED`
- **THEN** the row shows the company as active and its plan as ended, without a separate `ended` company status

#### Scenario: Company user opens platform URL
- **WHEN** a user without the platform admin flag opens `/platform/dashboard`
- **THEN** the page shows AccessDenied and makes no platform request

### Requirement: Supplier portal uses portal endpoints
The supplier portal SHALL read purchase orders and dashboard data, with the amount owed from `/portal/*` endpoints for the company the supplier picked.

#### Scenario: Supplier linked to two companies
- **WHEN** `GET /me` returns two `supplierCompanies`
- **THEN** the menu lists both, and choosing one calls `POST /me/switch-company` before purchase orders load

#### Scenario: Purchase order of another supplier
- **WHEN** the supplier opens a purchase order id that is not theirs
- **THEN** the backend returns 404 and the page shows not-found

### Requirement: Supplier accepts with one promised date
The supplier portal SHALL accept a purchase order with a single promised delivery date.

#### Scenario: Supplier accepts
- **WHEN** a supplier accepts a PO in the portal
- **THEN** the form asks for one promised date and no second date
