# SH-09 — Invoices
**Group:** 05-shops · **Role:** Owner, Manager, Staff (own) · **Flow:** F15, step 5
**Existing route:** src/app/(company)/workspace/[companySlug]/invoices

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Find an invoice to print it, or to see if it is paid.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/invoices` | `invoiceNumber`, `revisionNo`, `salesOrder.soNumber`, `shopName`, `totalAmount`, `paidAmount`, `dueAmount`, `createdAt`, `lineCount`. `search`; sort by date, number or total. |

## On this screen
- Row → SH-10
- Print opens the print window of the browser
- Record payment → SH-12
- Nobody creates an invoice here: packing makes it (F15)

## States
- **Empty:** “No invoices yet. The first one comes when an order is packed.”
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Not used: every company role has this page.
- **Role difference:** Staff see only their own invoices, under “My invoices”. The owner sees both warehouses.

## The four variations
1. **Table** — Total, what is still to pay and until when. Print from the row.
2. **Paper wall** — Each invoice looks like its paper, with a stamp that tells its state.
3. **List and paper** — The invoice opens beside the list, ready to print.
4. **By day** — How much was invoiced each day, and how much of it came in.

## Open questions
- Tabs for To pay, Late and Paid. **Taken:** ⚠ the contract has no filter for them on invoices. `GET /sales-orders?due=overdue` knows it for orders.
- Pay by. **Taken:** ⚠ the invoice has only `paymentTermsDays`. The day comes from `dueDate` of the order.
- `paidAmount` on the invoice. **Taken:** it is the amount at the moment the invoice was made. What is still to pay today comes from the order.
- Totals by day (variation 4). **Taken:** ⚠ no endpoint. The page adds up the invoices of 12 days itself.
