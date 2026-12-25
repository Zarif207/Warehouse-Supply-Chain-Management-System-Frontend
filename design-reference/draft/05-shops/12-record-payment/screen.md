# SH-12 — Record a payment and split it
**Group:** 05-shops · **Role:** Owner, Manager, Staff (own) · **Flow:** F17, steps 1–4
**Existing route:** src/app/(company)/workspace/[companySlug]/customers/[shopId]/payment

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Write down money that a shop paid, and see which orders it pays.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/shops/{id}/payments` | `amount`, `method` (CASH, BKASH, NAGAD, BANK_TRANSFER), `paidOn`, `reference`, `salesOrderId` (only to choose another order). |
| GET | `/api/v1/shops/{id}/payments` | `due` and `bills[]` with `soNumber`, `dueDate`, `totalAmount`, `amountPaid`, `isOverdue` for the split before saving. |

## On this screen
- After saving → SH-13
- The server splits again when it saves, oldest `dueDate` first; its `allocations` are the truth
- One key per form, so a double click makes one payment

## States
- **Empty:** The shop owes nothing: “Nothing to pay. You can still save it, the shop then has money left.”
- **Loading:** The split shows grey rows.
- **Error:** More than the shop owes: “This is BDT 1,537 more than they owe.” in yellow, saving is still possible.
- **Permission denied:** Staff who do not serve this shop get “This shop belongs to another person.”
- **Role difference:** Money taken by staff is stored as WITH_COLLECTOR until it is handed over (Open D19).

## The four variations
1. **Form and table** — What came in at the left. What it pays and what is left at the right.
2. **Filling the orders** — Three glasses, as tall as the open amount. The money fills them from the oldest.
3. **Keypad and slip** — Type the amount in big numbers. The slip for the shop writes itself.
4. **Down the line** — The money runs from order to order, and you see how much is still to use.

## Open questions
- The example of the flow has only one open order. **Taken:** Karim Store pays its last BDT 400 a week later. To show a split, this screen uses Janata Grocery from the test records, with three open orders.
- Splitting by hand over several orders. **Taken:** ⚠ the contract takes one `salesOrderId`, not amounts for each order. So the choice is: oldest first, or start with one order.
- More money than the debt. **Taken:** the contract has a `balance`; the flow does not say if it is allowed. Drawn as allowed with a hint.
- Correcting a wrong amount. **Taken:** ⚠ no endpoint, P1 (PAY-6). The hint before saving says that it cannot be changed.
- A paper slip for the shop (variation 3). **Taken:** ⚠ no endpoint. The browser prints it.
