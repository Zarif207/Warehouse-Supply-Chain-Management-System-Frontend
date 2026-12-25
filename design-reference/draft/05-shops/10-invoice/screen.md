# SH-10 — Invoice
**Group:** 05-shops · **Role:** Owner, Manager, Staff (own) · **Flow:** F15, step 5
**Existing route:** src/app/(company)/workspace/[companySlug]/invoices/[invoiceId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Read, print or hand over the invoice of one order.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/invoices/{id}` | `invoiceNumber`, `revisionNo`, `companyName`, `companyAddress`, `companyPhone`, `companyEmail`, `shopName`, `shopAddress`, `shopPhone`, `items[]` (`productName`, `sku`, `batchNumbers`, `quantity`, `unitPrice`, `lineTotal`), `totalAmount`, `paidAmount`, `dueAmount`, `previousDueAmount`, `enteredBy`, `confirmedBy`, `deliveredBy`. |

## On this screen
- Record payment → SH-12
- Order → SH-11
- Print uses the print window of the browser
- All texts are copies from the day of the invoice, so later changes never alter it

## States
- **Empty:** Not used.
- **Loading:** An empty paper with grey lines.
- **Error:** 404: “This invoice does not exist.”
- **Permission denied:** Staff who neither entered nor delivered the order get “This invoice belongs to another person.”
- **Role difference:** Staff see and print only their own invoices. All see the same paper.

## The four variations
1. **Paper and facts** — The invoice as it prints, with the open amount and the people beside it.
2. **Print view** — The whole window is the paper. Copies and paper size at the right.
3. **Two halves** — Dark half for what is still to pay, light half for what was sold. It prints like this too.
4. **The money first** — What is open and what was paid. The paper stands small beside it.

## Open questions
- Pay by. **Taken:** ⚠ not on the invoice, only `paymentTermsDays`. The day is counted from the delivery.
- Payments after the invoice (variation 4). **Taken:** ⚠ `paidAmount` stays as it was when the invoice was made. The list of payments comes from `GET /shops/{id}/payments`.
- Download PDF (variation 2). **Taken:** ⚠ no endpoint makes a PDF. The browser can save one from its print window.
- A changed bill gets a new version with a reason (P1). **Taken:** no endpoint. The version is only shown.
- The debt before this invoice. **Taken:** `previousDueAmount` is 0 for Karim Store, so no line is drawn. With a debt a line “Before this invoice” comes above Total.
