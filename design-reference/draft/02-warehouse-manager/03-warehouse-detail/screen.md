# WM-03 — Warehouse detail
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F4, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/warehouses/[warehouseId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Understand one building: how full it is, what is waiting, and who works there.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/warehouses/{id}` | `name`, `code`, `address`, `managers[]`, `shelvesUsed`, `shelvesTotal`, `stockValue`, `createdAt`. |
| GET | `/api/v1/warehouses/{id}/map` | Zones, racks, shelves with `state` and `pieces`, and `specialLocations[]` for RCV and Q-01. Zone totals are added from it. |
| GET | `/api/v1/inventory` | The product rows in variation 3, with `warehouseId`: `onHand`, `reserved`, `available`, `quarantined`. |

## On this screen
- Shelves in use, stock value, manager
- Pieces in each zone, added from the map
- Expires soon: shelves with `state` EXPIRING
- RCV and Q-01: `specialLocations[].pieces`
- People: `GET /members` for the owner. ⚠ no endpoint gives a manager their team

## States
- **Empty:** A new warehouse has RCV and Q-01 only: “Add your first zone”, which opens WM-04.
- **Loading:** The name shows from the list, numbers are grey.
- **Error:** Retry card in the body.
- **Permission denied:** 404 for a warehouse of another company or one the manager does not work in.
- **Role difference:** The owner can open every warehouse. Staff see the map (WM-05), not this page.

## The four variations
1. **Totals, zones, special places** — Four totals, three zones with every shelf as a small block, and RCV and Q-01 beside them with their next action.
2. **The whole floor in numbers** — Every shelf is a coloured cell with its pieces. Forty-eight shelves readable without scrolling.
3. **Stock first** — Tabs with the product table open: on hand, reserved, available and quarantine for this building.
4. **What needs you here** — A dark header, then four pieces of work this building is waiting for, then the zones.

## Open questions
- A manager cannot read the member list, which is for the owner. ⚠ no endpoint for “people here”. **Taken:** variation 1 shows names, the others only a count or the manager.
