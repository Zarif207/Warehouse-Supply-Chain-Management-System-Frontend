# Module 15. Picking, packing and delivery

Screens in this change: 15.1. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 15.1 Scan

| | |
|---|---|
| Chosen option | 2. Camera and card |
| Drawing | [sheet.png](../../../../design-reference/draft/03-warehouse-staff/09-scan/sheet.png) `design-reference/draft/03-warehouse-staff/09-scan/sheet.png`<br>[sheet-mobile.png](../../../../design-reference/draft/03-warehouse-staff/09-scan/sheet-mobile.png) `design-reference/draft/03-warehouse-staff/09-scan/sheet-mobile.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/scan` (existing) |
| Opens as | page |
| Who | Owner, Manager, Staff |
| Missing APIs | API-7-2, API-6-1 |

**Layout, top to bottom**

1. Header panel: "Scan" and "Type the number"
2. Left: camera frame with four corners; below it "Scanned today" with product, shelf and time
3. Right: product card with drawing, name, SKU, carton, pill "Found"; three numbers on shelf, held, you can sell; price, batch, supplier, barcode
4. Buttons "Open the product" and "History"
5. What waits for this product: put on a shelf, pick, count

**Phone:** As drawn: camera, product card with three numbers, scanned today; reached from the middle of the navigation.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `Drawer`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /products/lookup` | `id`, `name`, `sku`, `barcode`, `cartonSize`, `sellingPrice`, `available`, `search`, `warehouseId` | the code |
| `GET /inventory/products/{productId}` | `warehouses.onHand`, `warehouses.reserved`, `warehouses.available`, `warehouses.locations.shelf.code`, `warehouses.locations.batch.batchNumber`, `warehouses.locations.batch.expiryDate` | numbers and shelf |
| `GET /putaways` | `product.id`, `onHand` | "90 wait for a shelf" |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-7-2 Change a product or stop selling it: "Connect this barcode" for owner and manager
- API-6-1 What stands on one shelf: shelf codes

**States**

- Loading: The frame turns green at once, the card follows
- Empty: "Point at a barcode"
- Error: "No product has this barcode" with the number, Try again and Search by name
- No permission: Without the camera permission the page opens on "Type the number"; staff see no buying price

**Patterns:** UI-04 Number card, UI-06 Buttons, UI-15 Facts, UI-21 Empty, loading, error, not allowed, UI-26 Phone page for staff, UI-27 Motion, UI-30 Code and scan box

**Icons (lucide-react):** `ScanBarcode`, `Keyboard`, `History`, `Search`

**Added by plan**

- "Connect this barcode" (PRD, 8. Barcode scanning)
- Line "10 scans waiting" while there is no internet, for receiving and counting
