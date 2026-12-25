# SH-02 — New shop
**Group:** 05-shops · **Role:** Staff, Manager · **Flow:** F12, steps 1–2
**Existing route:** src/app/(company)/workspace/[companySlug]/customers

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Add a shop so that an order can be taken for it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/shops` | `name`, `phone` and `homeWarehouseId` are required. `contactPerson`, `email`, `area`, `address` are optional. `assignedStaffMemberId`, `creditLimit` and `paymentTermsDays` are sent by a manager only. |
| GET | `/api/v1/warehouses` | The home warehouse list. Staff get only their own warehouses, so Dhaka is filled in. |
| GET | `/api/v1/members` | For a manager: who sells to this shop. Staff do not see this field, the shop becomes theirs (default Q1). |

## On this screen
- After saving → SH-03
- Then a new order: SH-06
- Credit: SH-04

## States
- **Empty:** Not used.
- **Loading:** The button shows a spinner and cannot be pressed twice.
- **Error:** 409: “A shop with this phone number already exists.” It stands under the phone field with a link to that shop.
- **Permission denied:** Not used: every company role may add a shop.
- **Role difference:** A manager or owner also sees “Sold by”, “Credit limit” (default 0) and “Days to pay” (default 15).

## The four variations
1. **Form and next steps** — A plain form. Beside it, what happens after saving and why the credit is 0.
2. **Shop front** — The name lands on the sign of the shop while Jamal types.
3. **One short story** — Four sentences with gaps to fill in. It reads like a note about a visit.
4. **Start on the map** — Jamal picks the area first and sees which warehouse sends the goods.

## Open questions
- Position on the map (variation 4). **Taken:** ⚠ no endpoint stores a position. The pin stands in the middle of the area typed by the person.
- Phone check while typing (variation 3). **Taken:** ⚠ no own endpoint. The page can search with `GET /shops?search=`, but staff see only shops of their warehouse. The 409 answer is the real check.
- The business flow says the current form has no address field. **Taken:** drawn with the address, because the contract has it.
