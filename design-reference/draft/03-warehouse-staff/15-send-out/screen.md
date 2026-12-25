# WS-15 — Send the goods out
**Group:** 03-warehouse-staff · **Role:** Assigned staff · **Flow:** F16, steps 2–3
**Existing route:** src/app/(company)/workspace/[companySlug]/dispatch

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Say that the goods have left the warehouse.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/deliveries/{id}/dispatch` | No body. The delivery becomes OUT, the order OUT_FOR_DELIVERY, and on hand and reserved go down. Variation 3 sends one call for each order. |
| GET | `/api/v1/sales-orders/{id}` | Shop, address, goods, total and the invoice number. |

## On this screen
- After leaving → WS-16
- Call uses the phone
- Open in Maps sends the address to the map app

## States
- **Empty:** Does not apply.
- **Loading:** Shop first.
- **Error:** “This delivery has left already.”
- **Permission denied:** Only the assigned person sees the button.
- **Role difference:** A manager can see the page but not press the button.

## The four variations
1. **Check, then go** — Three things to have in the hand, the shop beside it.
2. **Map** — The way to Mirpur fills the page. Goods, money and buttons lie on a card.
3. **Load the van** — All packed orders of Jamal at once. The van shows what is in.
4. **Slide to leave** — One centred card with what will change and a slider that cannot be hit by accident.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Check, then go** — Shop and three checks.
2. **Map** — Map above, card below.
3. **Load the van** — Van and orders.
4. **Slide to leave** — Slider at the thumb.

## Open questions
- Who may send goods out? (D6) **Taken:** the assigned person only.
- The checklist of variation 1. **Taken:** ⚠ no endpoint. It only helps and is not saved.
- Undo after leaving by mistake. **Taken:** ⚠ no endpoint. That is why variation 4 uses a slider.
