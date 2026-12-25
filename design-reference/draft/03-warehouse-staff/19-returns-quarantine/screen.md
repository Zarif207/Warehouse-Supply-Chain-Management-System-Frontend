# WS-19 — Returns and quarantine
**Group:** 03-warehouse-staff · **Role:** Manager, Staff · **Flow:** 2.20, returns and quarantine decision (P1, INV-5)
**Existing route:** src/app/(company)/workspace/[companySlug]/returns

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Decide what happens with goods that cannot be sold as they are.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/inventory` | Quarantined pieces for each product, batch and warehouse. The row says how many, not why. |

⚠ The quarantined quantity is backed. Returns and decisions have no endpoint.

## On this screen
- Sent back → the supplier’s order
- Put on the shelf → choose a shelf as in WS-08
- A return lowers what the shop owes

## States
- **Empty:** “Quarantine is empty.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** A supplier cannot open it.
- **Role difference:** Staff may record a return. Only the manager or owner decides.

## The four variations
1. **Table** — Product, reason and origin in a row, with the three possible decisions as buttons.
2. **One by one** — One product fills the page with three large choices and what each means for the money.
3. **Four columns** — Drag from “To decide” to send back, shelf or throw away. Earlier decisions stay visible.
4. **By origin** — Broken on arrival at the left, back from shops at the right, with what the shop owes less.

## Open questions
- Deciding: put back, throw away, send back (INV-5, P1). **Taken:** ⚠ no endpoint.
- Recording a return from a shop (DEL-7, P1). **Taken:** ⚠ no endpoint. “Record a return” is drawn but leads nowhere today.
- Why a piece is in quarantine and from whom. **Taken:** ⚠ not in the answer of `GET /inventory`. The drawings take it from the receipt and the return.
- Is the mango juice returned by Karim Store sold again (D12)? **Taken:** no. It is damaged, so only send back or throw away make sense.
