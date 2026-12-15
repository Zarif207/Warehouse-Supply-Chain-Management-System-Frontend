# Products (CAT)

Sources: PRD "Roles and permissions", "Stock rules", feature 8, "Inactive products", discounts; brief "Product settings".

## Business rules

- **BR-CAT-001** The owner or a manager adds and edits products. Products belong to the company, not to one warehouse. `[PRD]` (who) `[Derived]` (company level)
- **BR-CAT-002** A product has: name, product code, optional barcode, unit (piece), pieces per carton, buying price, selling price, batch tracking on or off, and active or inactive. `[PRD]` `[Brief]`
- **BR-CAT-003** The product code is unique in the company. If a product has no barcode, the system gives it a code that staff can type or scan. `[PRD]`
- **BR-CAT-004** A barcode is unique in the company and points to one product. An unknown barcode can be linked to a product by the owner or a manager. `[PRD]` `[Derived]` (uniqueness)
- **BR-CAT-005** Pieces per carton is a whole number of at least 1. Users may enter cartons; the system stores pieces. 5 cartons of 24 = 120 pieces. `[PRD]` `[Brief]`
- **BR-CAT-006** Buying and selling prices are BDT amounts of at least 0 and include VAT. `[PRD]` (VAT) `[Derived]` (≥ 0). Whether prices differ by warehouse, and which buying price is used for stock value, is open: `DEC-22`.
- **BR-CAT-007** Batch tracking is set per product. With tracking on, every receipt needs a batch number and expiry date; with it off, stock is recorded without a batch and FEFO does not apply. `[PRD]` `[Brief]` Changing the setting once stock exists is open: `DEC-31`.
- **BR-CAT-008** Products are never deleted once used in any record; they are made inactive. `[PRD]` Deleting a never-used product: `DEC-31`.
- **BR-CAT-009** Only the owner makes a product inactive. If the product still has stock, the system shows a warning first. `[PRD]`
- **BR-CAT-010** An inactive product does not appear in new purchase orders, sales orders or transfers. Its stock, history, open orders and reports stay. `[PRD]` (new orders) `[Derived]` (open orders continue)
- **BR-CAT-011** A price change applies only to orders entered after the change. Each order line keeps the price saved when it was entered. `[PRD]`

## Edge cases

| ID | Case | Expected behavior |
| --- | --- | --- |
| EC-CAT-01 | Two products get the same barcode. | The second save is rejected. |
| EC-CAT-02 | Pieces per carton is set to 0 or 2.5. | Rejected. |
| EC-CAT-03 | The owner makes a product with 40 pieces in stock inactive. | A warning shows the stock; after confirming, the product is inactive and the 40 pieces stay. |
| EC-CAT-04 | An SR adds an inactive product to a new order. | Not offered; an API call is rejected. |
| EC-CAT-05 | A Pending order holds an inactive product when a manager confirms it. | Confirmation continues for the existing line. `[Derived]` |

## Acceptance criteria

- **AC-CAT-01** Given a product with 24 pieces per carton, when staff enter 5 cartons, then 120 pieces are recorded.
- **AC-CAT-02** Given an existing barcode, when another product is saved with it, then the save fails.
- **AC-CAT-03** Given an inactive product, when an SR searches products for a new order, then it is not listed.
- **AC-CAT-04** Given an order entered at BDT 70, when the selling price changes to BDT 75, then the order and its invoice still show BDT 70.
