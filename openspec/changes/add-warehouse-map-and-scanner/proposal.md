## Why

The `05. Warehouse Management` card has two screens without a page: Warehouse Map (PRD feature 9) and Barcode Scanner (PRD feature 8). The map payload (`GET /warehouses/{id}/map`) and shelf detail (`GET /shelves/{id}`) exist, and so do `GET /scans/lookup`, `POST /scans` and `POST /scans/batch`. Today the warehouse page lists racks and shelves for editing, but nobody can see the layout, search a product on it, or scan a code. My Tasks is done in `integrate-workspace-insights-api`.

## What Changes

- **Warehouse map** (`/warehouses/[warehouseId]/map`, all roles): racks placed on their grid per zone, shelves coloured with a text label for empty, in use, expiring soon and blocked or expired, receiving and quarantine areas, a product search that marks every shelf holding the product, a shelf panel with its contents (`GET /shelves/{id}`) and links to count the shelf and open a batch. A phone shows the same data as a list.
- **Scanner** (`/scan`, all roles): type or scan a code (camera through `BarcodeDetector` when the browser has it), look it up, and show a clear message for an unknown code. With a receiving or stock-count context chosen, each scan gets its own `clientScanId`, is saved on the phone and sent with `POST /scans/batch` when the phone is online; the screen shows how many scans wait. Picking is never queued.
- Sidebar: "Scan" for every role. A "Map" action on the warehouse page.

## Impact

- Assumed: scan context types `RECEIVING` and `STOCK_COUNT` (only `RECEIVING` is in the mock); `GET /scans/lookup` answers 404 for an unknown code; the context id of a receiving scan is the purchase order waiting at the dock.
- Not built: connecting an unknown barcode to a product (manager action), printing labels (out of scope in the PRD), the camera on browsers without `BarcodeDetector` (typing works).
