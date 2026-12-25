# WM-05 — Warehouse map
**Group:** 02-warehouse-manager · **Role:** Owner, Manager, Staff · **Flow:** F4, frontend note (P1)
**Existing route:** src/app/(company)/workspace/[companySlug]/warehouses/[warehouseId]/map

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find a shelf, and see where the building is full, empty or about to expire.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/warehouses/{id}/map` | `zones[].racks[]` with `gridX`, `gridY`; `shelves[]` with `code`, `state`, `pieces`, `lastCountedAt`; `specialLocations[]` for RCV and Q-01. |

## On this screen
- Colour: `state` EMPTY, IN_USE, EXPIRING, BLOCKED
- Number on a shelf: `pieces`
- What is on the open shelf: `GET /inventory/products/{productId}` after a product search. ⚠ no endpoint lists the products of one shelf
- Count this shelf → WS-18. Move the goods ⚠ no endpoint (RELOCATE movements exist, but no call makes one)

## States
- **Empty:** A building without racks: “Add your first zone”, linked to WM-04.
- **Loading:** Grey racks in the right places.
- **Error:** Retry card.
- **Permission denied:** 404 for another company’s building.
- **Role difference:** Staff see their own building, without Move. The coloured map is P1.

## The four variations
1. **Plan from above** — Racks grouped by zone, each shelf a coloured line with its number of pieces. The chosen shelf opens beside it.
2. **Standing in front of the rack** — One zone at a time, seen from the front with boxes on the shelves. What a person sees when they look up from the phone.
3. **The room in three dimensions** — The whole building drawn as a model. Searching for mango juice lights up its shelf.
4. **How full, as a heat map** — Shades instead of states. Shows overloaded and empty shelves in one look, with the five fullest listed.

## Open questions
- ⚠ no endpoint returns what is on one shelf. **Taken:** the panel is drawn with product, batch and expiry, because the map is of little use without it.
- ⚠ no endpoint moves goods between two shelves. **Taken:** “Move the goods” is drawn in variation 1 only.
