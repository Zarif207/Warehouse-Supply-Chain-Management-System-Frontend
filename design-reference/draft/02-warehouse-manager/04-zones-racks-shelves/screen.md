# WM-04 — Zones, racks and shelves
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F4, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/warehouses/[warehouseId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Give every place in the building an address, so goods can be found.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/warehouses/{id}/map` | What exists now: `zones[].racks[].shelves[]` with `gridX`, `gridY`. |
| POST | `/api/v1/warehouses/{id}/zones` | Sends `name`. |
| POST | `/api/v1/zones/{id}/racks` | Sends `code`, `gridX`, `gridY`. The place on the floor in variation 2. |
| POST | `/api/v1/racks/{id}/shelves` | Sends `count`. The system makes the codes D-01-01 to D-01-04. |

## On this screen
- One save makes up to three calls: zone, rack, shelves
- Shelf codes are made by the system from the rack code
- RCV and Q-01 are shown and cannot be changed
- Rename, move or remove ⚠ no endpoint

## States
- **Empty:** Only RCV and Q-01, with the form open.
- **Loading:** Grey tree, grid or rows.
- **Error:** 409 when a code repeats, under the field. If the zone was made but the rack failed, the page says so and keeps the rest of the form.
- **Permission denied:** Staff do not see it.
- **Role difference:** Owner and manager may both add.

## The four variations
1. **Tree and form** — The building as a tree on the left, the chosen rack on the right. Clear about what is inside what.
2. **Placed on the floor** — Racks stand on a grid as in the real room. Tap a free place and the rack is made there.
3. **Rows in a table** — Every rack is a row and a new one is typed at the bottom. Fast for someone who adds many.
4. **Three answers** — Zone, racks, shelves. The rack is drawn with its codes before anything is made.

## Open questions
- ⚠ no endpoint renames, moves or deletes a zone, rack or shelf. WH-5 says a shelf with goods cannot be removed. **Taken:** only “Remove” of an unsaved rack is drawn.
- The place on the floor (`gridX`, `gridY`) is required by the contract, but the flow does not ask for it. **Taken:** variation 2 asks for it, the others put the rack in the next free place.
