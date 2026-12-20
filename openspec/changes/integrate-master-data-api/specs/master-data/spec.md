## ADDED Requirements

### Requirement: Contract-shaped master data
The products, warehouses, suppliers and customers pages SHALL read their data through module services in the backend contract shape (field names, decimal-string money, `{ id, name }` references, `isActive` flags) and SHALL NOT import `*.demo.ts` files.

#### Scenario: Products list
- **WHEN** the products page loads
- **THEN** each row shows `sku`, `barcode`, `cartonSize`, prices from decimal strings and stock from `stock.onHand` and `stock.available`

#### Scenario: Empty catalog
- **WHEN** `GET /products` returns an empty page
- **THEN** the page shows the empty state with the add-product action for roles that may add products

### Requirement: Server-side paging, search and filters
List pages SHALL send page, limit, search and filters as query parameters, keep them in the URL, and reset to page 1 when a filter changes.

#### Scenario: Filter change
- **WHEN** the user is on page 3 of suppliers and changes the status filter
- **THEN** the request is sent with `page=1` and the URL shows the new filter

### Requirement: Role-dependent fields
The UI SHALL treat buying price, cost and margin as optional and SHALL hide their columns when the response does not include them.

#### Scenario: Staff opens products
- **WHEN** a staff user loads products and the response has no `buyingPrice`
- **THEN** the buying price column is not shown and no error occurs

### Requirement: Writes use contract bodies
Create and update forms SHALL send the request bodies listed in the backend contract and show field errors from a 422 `issues` list.

#### Scenario: Duplicate shop phone
- **WHEN** creating a shop returns 409 `DUPLICATE_PHONE`
- **THEN** the phone field shows the backend message and the form stays open

#### Scenario: Another company's record
- **WHEN** the user opens a supplier id that belongs to another company
- **THEN** the backend returns 404 and the page shows not-found

### Requirement: Fixes from the backend data mapping
Master data screens SHALL follow the PRD where `docs/database/08-frontend-data-mapping.md` lists a difference: separate `sku` and `barcode`, a unit cost on opening stock lines, one signed shop balance, and the add-shop action gated by `canAddShops`.

#### Scenario: Sales rep without add-shop permission
- **WHEN** `/me` has `isSalesRep: true` and `canAddShops: false`
- **THEN** the customers page hides the add-shop button

#### Scenario: Supplier payment method
- **WHEN** the user records a supplier payment
- **THEN** the method list offers only `CASH`, `BKASH`, `NAGAD` and `BANK_TRANSFER` with UI labels

#### Scenario: Opening stock without cost
- **WHEN** the user adds opening stock without a unit cost
- **THEN** the form marks the cost field as required before sending
