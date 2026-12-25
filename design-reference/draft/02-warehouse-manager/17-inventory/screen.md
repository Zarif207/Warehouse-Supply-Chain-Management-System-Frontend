# WM-17 — Inventory
**Group:** 02-warehouse-manager · **Role:** Owner, Manager, Staff · **Flow:** F18, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/inventory

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See how much of each product there is, how much is promised to shops, and what needs action.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/inventory` | One row per product and warehouse: `onHand`, `reserved`, `available`, `quarantined`, `nextExpiryDate`, `isExpiringSoon`, `isLow`. `attention=true` gives low and expiring together. |

## On this screen
- A row opens WM-18
- Order → WM-10 with the product filled in
- Sort by name, on hand, available or next expiry

## States
- **Empty:** “No stock yet.” with a button to the first purchase order.
- **Loading:** Rows with grey bars.
- **Error:** Message above the table and Try again.
- **Permission denied:** A supplier has no inventory.
- **Role difference:** Staff see the same without buying price. Managers and staff see their own warehouses only.

## The four variations
1. **Table with a bar** — Four totals, then each product with a bar that splits free and held pieces. Filters on top.
2. **Three lanes** — Products sorted by what to do: order again, sell soon, or nothing. No table.
3. **List and detail** — The list stays at the left. One product shows its split as a ring, with shelf and batch below.
4. **Two warehouses, mirrored** — The product in the middle, Dhaka to the left and Chattogram to the right. Made for the owner.

## Open questions
- The answer has no totals for the four numbers on top and no reorder level. **Taken:** totals are added up over all pages; the reorder level comes from `GET /products`.
- `attention` mixes low and expiring. **Taken:** the page splits them with the two flags in each row.
- There is no category filter on this endpoint. **Taken:** the category chips filter through the product list.
