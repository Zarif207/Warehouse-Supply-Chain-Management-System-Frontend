# WM-25 — Reports
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F18, objective: explain any figure
**Existing route:** src/app/(company)/workspace/[companySlug]/reports

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Look back at sales, stock and money, and take the result to a meeting.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/dashboard` | `salesLast30Days`, `stockFlow[]` for 7 days, `stockValue`, `shopDue`, `supplierDue`, `warehouses[]`. |

⚠ Seven days of stock flow and 30-day sales are backed. Everything else has no endpoint.

## On this screen
- A bar opens the shop or product
- Dates change everything on the page
- Download as a table, print as one page

## States
- **Empty:** “Your first report is ready after the first delivery.”
- **Loading:** Titles show, charts are grey.
- **Error:** Each chart fails alone.
- **Permission denied:** Staff do not have reports.
- **Role difference:** A manager sees their warehouse and no supplier dues.

## The four variations
1. **One page of charts** — Sales over time, best shops, best products, pieces in and out. No choosing first.
2. **A shelf of reports** — Six cards. Each shows its answer and a small chart, and opens the full report.
3. **Questions** — Choose a question and get a sentence as the answer, with the chart that proves it.
4. **Paper** — One printable page. Tick what belongs in it, then print it or send it.

## Open questions
- ⚠ no endpoint for sales per day, best shops, best products, dates or a download. **Taken:** the dashboard backs the 30-day total, 7 days of pieces, stock value and dues. The rest is added up from the demo records and needs a report endpoint.
- Which day counts for a sale? **Taken:** the day it was delivered, as `salesLast30Days` does.
- Weekly email in variation 2. **Taken:** ⚠ no endpoint. Drawn as an idea.
