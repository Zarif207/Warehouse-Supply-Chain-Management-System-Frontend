# Tenancy and accounts (TEN)

Sources: PRD "Roles and permissions", "Registration and free trial", "General requirements"; brief "How a company starts"; `.ai/rules/multi-tenancy.md`.

## Business rules

### Company isolation

- **BR-TEN-001** Every record that belongs to a company stores its company ID. No query reads or changes company data without filtering by the company ID taken from the session. `[PRD]` `[Brief]`
- **BR-TEN-002** The company in the URL (`companySlug`) only selects which workspace is shown. It never grants access. The server checks that the logged-in user is an active member of that company. `[PRD]` (repo rule)
- **BR-TEN-003** IDs in a request body or path that belong to another company are treated as not existing. The server never reveals that the record exists. `[Derived]` `DEC-33`
- **BR-TEN-004** A record may only reference records of the same company. For example, a sales order cannot use a product, shop or warehouse of another company. `[Derived]`
- **BR-TEN-005** Codes that must be unique (product code, barcode, shop phone, warehouse name, invoice number) are unique within a company, not across the platform. `[Derived]`
- **BR-TEN-006** Live updates, caches, emails, AI answers, exports and reports are scoped to one company and, where relevant, to the user's warehouses. One company's data never appears in another company's channel or cache. `[PRD]` (repo rule)

### Registration

- **BR-TEN-010** An owner registers with an email address or a Google account and enters the company name. A company and its owner account are created together, and the 30-day trial starts at once. No Platform Admin approval is needed. `[PRD]` `[Brief]` See `DEC-05` for suspension.
- **BR-TEN-011** Right after registration, the system asks whether to import demo data (see `BR-PLT-010`). `[PRD]`
- **BR-TEN-012** A company has exactly one owner. `[Derived]` Changing the owner is open: `DEC-07`.
- **BR-TEN-013** A company's URL slug is unique on the platform and is generated from the company name. `[Derived]`

### Invitations

- **BR-TEN-020** The owner invites employees by email with a role, a list of warehouses (required for managers and staff) and permission flags. `[PRD]`
- **BR-TEN-021** The owner or a manager invites a supplier to the portal from a supplier record. `[PRD]` (manager: `[Derived]`)
- **BR-TEN-022** An invitation works for 7 days and only once. A new invitation to the same email cancels the older open one. `[PRD]` (7 days) `[Derived]` (rest)
- **BR-TEN-023** If the invited supplier email already has a supplier account, the new company is linked to that account. One supplier account can serve many companies. `[PRD]`
- **BR-TEN-024** An invitation cannot be sent if the plan's user limit would be exceeded. Suppliers do not count as users. `[PRD]` Counting rules: `DEC-08`.
- **BR-TEN-025** An employee invitation to an email that already belongs to an employee of another company is handled by `DEC-06`.

### Employees

- **BR-TEN-030** A manager or staff member must have at least one assigned warehouse while active. `[Derived]`
- **BR-TEN-031** The owner can change an employee's role, flags and warehouses at any time. Removing a warehouse from a staff member returns their open tasks there to that warehouse's managers. `[Derived]`
- **BR-TEN-032** When an employee leaves, the owner makes the account inactive. The employee is logged out and cannot log in. The account is never deleted, so old records still show who did the work. `[PRD]`
- **BR-TEN-033** When an employee becomes inactive, their open tasks return to the managers of the warehouse, and the system shows any collected money they have not handed in. `[PRD]`
- **BR-TEN-034** The owner cannot make their own account inactive. `[Derived]` `DEC-07`
- **BR-TEN-035** An inactive employee can be made active again by the owner, if the plan's user limit allows it. `[Derived]`

## Workflows

### Invitation status

| From | To | Trigger | By | Effect |
| --- | --- | --- | --- | --- |
| — | Pending | Invitation sent | Owner (suppliers: owner or manager) | Email sent and logged (`BR-PLT-020`) |
| Pending | Accepted | Invitee sets a password or signs in with Google | Invitee | Employee or supplier link becomes active |
| Pending | Expired | 7 days pass | System | Link stops working |
| Pending | Cancelled | Owner cancels, or sends a new invitation to the same email | Owner | Link stops working |

### Employee status

`Active` ⇄ `Inactive` by the owner. Inactive: logged out, tasks returned, unhanded money shown.

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-TEN-01 | A user changes `companySlug` in the URL to another company's slug. | Not found. No data from the other company loads. |
| EC-TEN-02 | A request sends a `warehouseId` of another company inside a valid body. | Not found; nothing is saved. |
| EC-TEN-03 | An invitation link is opened after 7 days. | "Invitation expired"; the owner can send a new one. |
| EC-TEN-04 | The same invitation link is opened twice. | The second use fails; the account already exists. |
| EC-TEN-05 | The owner invites a sixth user on a 5-user plan. | Blocked with a message to upgrade. |
| EC-TEN-06 | An employee with open pick tasks and BDT 3,000 collected is made inactive. | Tasks go back to the managers; the BDT 3,000 stays "with the collector" and appears as unhanded money. |
| EC-TEN-07 | Two owners register companies with the same name. | Both succeed; the second gets a different slug. |

## Acceptance criteria

- **AC-TEN-01** Given company A and company B, when a user of A requests any list or record of B by ID, slug or filter, then nothing from B is returned.
- **AC-TEN-02** Given a new visitor, when they register with an email address and a company name, then the company exists, they are its owner, the trial ends in 30 days, and they are asked about demo data.
- **AC-TEN-03** Given an invitation sent 8 days ago, when the invitee opens it, then it is rejected as expired.
- **AC-TEN-04** Given a supplier account already linked to company A, when company B invites the same email, then the account is linked to both, and the supplier sees A's and B's orders separately.
- **AC-TEN-05** Given an active staff member who is logged in, when the owner makes them inactive, then their next request fails as logged out and their open tasks appear in the manager's list.
- **AC-TEN-06** Given an automated test suite, when every company-scoped endpoint is called with another company's IDs, then every call returns not found. (Brief success check.)
