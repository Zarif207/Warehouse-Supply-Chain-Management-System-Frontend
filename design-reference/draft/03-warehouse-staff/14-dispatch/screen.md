# WS-14 — Dispatch
**Group:** 03-warehouse-staff · **Role:** Owner, Manager, Staff · **Flow:** F16, step 2
**Existing route:** src/app/(company)/workspace/[companySlug]/dispatch

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Follow all deliveries of the day, from packed to delivered.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/deliveries` | Order, shop with area and phone, `assignedTo`, `attemptNo`, `status`, `pieces`, `totalAmount`, `dispatchedAt`. |

## On this screen
- Row → WS-15 when it is ready, WS-16 when it is on the road
- Orders without a person → WS-13
- Orders that are still being picked come from their status in `GET /sales-orders`

## States
- **Empty:** “No deliveries today.”
- **Loading:** Grey rows, the map stays empty.
- **Error:** Message and Try again.
- **Permission denied:** A supplier cannot open it.
- **Role difference:** Staff see only their own deliveries. Owner and manager see all.

## The four variations
1. **Table** — All ten with the person, the money to collect and the status.
2. **Three columns** — Being picked, ready, on the road. An order moves to the right.
3. **By person** — One card for each person with their stops in order and the money they will collect.
4. **Map** — Stops on the map, colour shows the status. The list is beside it.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Table** — Six rows.
2. **Three columns** — One column with call, map and arrive.
3. **By person** — Stops in order with the total to collect.
4. **Map** — Map with the next stop on a card.

## Open questions
- Where is the driver now? **Taken:** ⚠ no endpoint. The map shows shops, not people.
- Order of the stops. **Taken:** ⚠ no field. They are in order of assigning.
- Coordinates of a shop. **Taken:** ⚠ not in the contract, only area and address.
