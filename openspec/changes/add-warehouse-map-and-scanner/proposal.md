## Why

The `05. Warehouse Management` card has two screens without a page: Warehouse Map (PRD feature 9) and Barcode Scanner (PRD feature 8). The map (`GET /warehouses/{id}/map`) and the product lookup (`GET /products/lookup`) exist. The content of one shelf does not (API-6-1), and there are no `/scans` endpoints. Today the warehouse page lists racks and shelves for editing, but nobody can see the layout, search a product on it, or scan a code. My Tasks is done in `integrate-workspace-insights-api`.

## What Changes

- **Warehouse map** (`/warehouses/[warehouseId]/map`, all roles): racks placed on their grid per zone, shelves coloured with a text label for empty, in use, expiring soon and blocked or expired, receiving and quarantine areas, a product search that marks every shelf holding the product, a shelf panel with its contents (API-6-1) and links to count the shelf and open a batch. A phone shows the same data as a list.
- **Scanner** (`/scan`, all roles): type or scan a code (camera through `BarcodeDetector` when the browser has it), look it up, and show a clear message for an unknown code. Scans made while receiving or counting stay on the phone when it is offline and are sent once as counted lines when it is online; the screen shows how many wait. Picking is never queued; it sends its own `clientScanId`.
- Sidebar: "Scan" for every role. A "Map" action on the warehouse page.

## Chosen screens (2026-12-25)

The owner chose one drawing for every screen. This change plans 2 of the 99:

- **Module 6, Warehouses and shelves:** 6.5 Warehouse map
- **Module 15, Picking, packing and delivery:** 15.1 Scan

Older text in this change that describes a layout differently is replaced by `screens/`.

## Impact

- A code is found with `GET /products/lookup?search=`; no result means an unknown code.
- Connecting an unknown barcode to a product is API-7-2. Not built: printing labels (out of scope in the PRD), the camera on browsers without `BarcodeDetector` (typing works).
