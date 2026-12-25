# WS-16 — Complete a delivery and take payment
**Group:** 03-warehouse-staff · **Role:** Assigned staff · **Flow:** F16, steps 4–5 → F17
**Existing route:** src/app/(company)/workspace/[companySlug]/dispatch

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Record that the shop took the goods and what it paid.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/deliveries/{id}/complete` | `payment` with `amount` 1000 and `method` CASH, and optional `code` and `lines[]`. The order becomes DELIVERED and PARTLY_PAID. |

## On this screen
- Not delivered → WS-17
- After saving → next stop in WS-14
- `reference` is asked for bKash, Nagad and bank
- The due date is the delivery day plus the payment days of the shop

## States
- **Empty:** Payment starts empty, not at 0 and not at the total.
- **Loading:** Does not apply.
- **Error:** “You cannot take more than BDT 1,400.” · “The code is wrong. 2 tries are left.”
- **Permission denied:** Only the assigned person.
- **Role difference:** Staff cannot change the total.

## The four variations
1. **Two questions** — Did Karim take everything, and how much is paid now? Both on one page.
2. **Cash desk** — A number pad and a large amount. The rest is worked out while typing.
3. **Goods, money, code** — Three steps. The last one is the six-digit code that the shop received.
4. **On the invoice** — The payment is written on the invoice itself. Karim signs on the screen.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **Two questions** — Goods, then money.
2. **Cash desk** — Amount and pad.
3. **Goods, money, code** — Three steps with the code open.
4. **On the invoice** — The invoice with amount and signature.

## Open questions
- The six-digit code (variation 3). **Taken:** P1 in the flows, yet `code` is in the contract. It is drawn in one variation only.
- A shop takes only a part. **Taken:** P1 (DEL-8). `lines[].quantityAccepted` exists, the demo accepts all or nothing.
- Signature (variation 4). **Taken:** ⚠ no field in the contract.
- Cash hand-over to the company (D19). **Taken:** the payment is stored as WITH_COLLECTOR. ⚠ no endpoint to confirm the hand-over.
- Copy by SMS. **Taken:** ⚠ no endpoint.
