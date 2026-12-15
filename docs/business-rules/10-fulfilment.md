# Picking, packing, delivery and invoice (FUL)

Sources: PRD feature 5 (with "Invoice"), feature 8, "Emails", "Parts that can come later"; project context steps 9–11.

## Business rules

### Picking and packing

- **BR-FUL-001** The pick list shows shelf, product, batch and quantity for every reservation line, in shelf order. `[PRD]`
- **BR-FUL-002** Staff, a manager or the owner of the warehouse picks. Whether picking is assigned to one staff member: `DEC-10`. `[PRD]`
- **BR-FUL-003** Picking needs an internet connection, because reservations can change. `[PRD]`
- **BR-FUL-004** Each picked item is scanned. A wrong product or batch is not accepted. `[PRD]`
- **BR-FUL-005** Picked quantity cannot be more than the reserved quantity of that line. `[Derived]`
- **BR-FUL-006** If a product is missing from the shelf, staff report it. The manager chooses another shelf (the system reserves there by FEFO) or reduces the order (`BR-SO-027`). `[PRD]` Whether the report also starts a stock count: `DEC-28`.
- **BR-FUL-007** Staff mark the order Packed when every reserved line is picked. `[PRD]`

### Delivery

- **BR-FUL-010** The owner or a manager assigns a packed order to one staff member, who sees it in their task list. `[PRD]`
- **BR-FUL-011** When the goods leave, the order becomes Out for delivery, stock goes down (`DISPATCH`), the reservation is consumed, and the shop receives an email with a tracking link and a 6-digit delivery code. Without an email address, the manager copies the link and code and sends them by phone message. `[PRD]`
- **BR-FUL-012** The tracking page is public through its link, shows only that order's timeline and never shows the delivery code or the shop's dues. `[PRD]` (only that order, no code) `[Derived]` (no dues)
- **BR-FUL-013** The tracking link uses a random, unguessable token. `[Derived]`
- **BR-FUL-014** At the shop, staff enter the code. A correct code lets them record accepted and returned pieces per line and the payment received. The order becomes Delivered or Partly delivered. `[PRD]`
- **BR-FUL-015** After 5 wrong codes, only a manager or the owner can complete the delivery, with a reason. `[PRD]`
- **BR-FUL-016** If the delivery fails, staff choose a reason. They can try again, or bring the goods back; all pieces then go to quarantine and the order is Returned. `[PRD]`
- **BR-FUL-017** The delivery code can be postponed (PRD "Parts that can come later" #4). Without it, staff press a button to mark the order delivered. `[PRD]`

### Invoice

- **BR-FUL-020** An invoice is created when the order is Packed. Users can print it or download it as a PDF. `[PRD]`
- **BR-FUL-021** The invoice shows invoice number, date, company, shop, products, quantities, prices, discount, total, amount paid, earlier due and new total due. Prices include VAT, so VAT is not calculated separately. `[PRD]`
- **BR-FUL-022** Invoice numbers are unique and sequential within a company. `[Derived]`
- **BR-FUL-023** If the shop returns goods at delivery, a revised invoice is created with the same number. Earlier versions are kept. `[PRD]`
- **BR-FUL-024** Staff can print the invoices of their own deliveries; SRs those of their own orders. `[PRD]`

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-FUL-01 | Staff scan batch May while the pick list says batch March. | Rejected (`BR-FUL-004`). |
| EC-FUL-02 | The shelf has 8 of the 10 reserved pieces. | Staff report 2 missing; the manager re-reserves from another shelf or reduces the order. |
| EC-FUL-03 | Staff lose internet during picking. | Picking stops until online; picks already saved stay. |
| EC-FUL-04 | The 6th code attempt by staff. | Blocked; only a manager can complete, with a reason. |
| EC-FUL-05 | A visitor changes the tracking link token. | Not found. |
| EC-FUL-06 | The shop accepts 8 of 10 pieces. | Partly delivered; revised invoice with the same number for 8 pieces. |
| EC-FUL-07 | Staff try to mark Out for delivery without an assigned delivery. | Rejected. `[Derived]` |

## Acceptance criteria

- **AC-FUL-01** Given a confirmed order, when staff pick with the right scans, pack, and the assigned staff deliver with the correct code, then the order is Delivered and stock went down when it left.
- **AC-FUL-02** Given an order Out for delivery, when a wrong code is entered, then it is rejected; after 5 wrong codes, only a manager can complete it, with a reason.
- **AC-FUL-03** Given a returned delivery of 8 accepted pieces out of 10 at BDT 100, then the revised invoice shows 8 pieces and BDT 800, and the first version is still available.
- **AC-FUL-04** Given the tracking link, when it is opened without logging in, then it shows the order timeline and no delivery code.
