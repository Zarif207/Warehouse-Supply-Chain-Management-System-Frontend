# SH-13 — Shop ledger: bills and payments
**Group:** 05-shops · **Role:** Owner, Manager, Staff (own) · **Flow:** F17, outcome
**Existing route:** src/app/(company)/workspace/[companySlug]/customers/[shopId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Answer the question of a shop: what did I buy, what did I pay, and why do I owe this?

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/shops/{id}/payments` | `shop` with limit and days, `due`, `balance`, `openingDue`, `bills[]` (`soNumber`, `deliveredAt`, `dueDate`, `totalAmount`, `amountPaid`, `isOverdue`), `payments[]` (`amount`, `method`, `paidOn`, `reference`, `receivedBy`, `collectionStatus`, `allocations[]`) and `returns[]`, which the contract still leaves empty. |

## On this screen
- Record payment → SH-12
- Order → SH-11
- Print statement uses the print window of the browser
- Owes then = debt before + bill − payment − credit for goods that came back later

## States
- **Empty:** “Nothing bought yet.” with a button for the first order.
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Staff who do not serve this shop get “This shop belongs to another person.”
- **Role difference:** Staff see it for their own shops. They see “With Jamal” on cash not handed over yet.

## The four variations
1. **Statement** — Line by line with the debt after each one, like a bank paper.
2. **Money and orders** — Orders at the left, money at the right. A ribbon shows which payment paid which order.
3. **The debt over time** — It goes up with a delivery and down with a payment. The last lines stand below.
4. **Order by order** — Each order is one bar, filled by its payments. Open orders come first.

## Open questions
- Credit for goods that came back. **Taken:** ⚠ the contract has `returns[]`, but says that it is always empty. The line RET-39 needs number, day and amount there.
- Karim Store in this ledger. **Taken:** It has three lines only: bill 1,400, paid 1,000, paid 400, owes 0. So Janata Grocery continues here from SH-12.
- The debt after each line (variations 1 and 3). **Taken:** ⚠ not in the answer. The page counts it from `openingDue`, the bills, the payments and the returns.
- Pages and dates. **Taken:** ⚠ the endpoint has no paging and no date filter, it sends all lines at once. The page cuts them itself.
- A payment that was wrong. **Taken:** `reversesPaymentId` exists for the opposite entry, but ⚠ no endpoint creates one (PAY-6, P1).
