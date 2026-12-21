## 1. Warehouse map

- [x] 1.1 Shelf detail service + hook (`GET /shelves/{id}`)
- [x] 1.2 `/warehouses/[warehouseId]/map` grid with four states and text labels, special locations, list view on phones
- [x] 1.3 Product search that marks the shelves holding the product
- [x] 1.4 Shelf panel with contents, count link and batch link; link from the warehouse page

## 2. Scanner

- [x] 2.1 Types, lookup service, batch send service and hooks
- [x] 2.2 Offline queue in local storage with `clientScanId`, sent on reconnect, "N scans waiting"
- [x] 2.3 `/scan` page: typed code, camera when available, unknown code message, receiving and count contexts
- [x] 2.4 Sidebar item "Scan" for every role

## 3. Checks

- [x] 3.1 Walk both pages with mocks as owner and staff; scan with the network off
- [x] 3.2 Run lint, tsc and build
