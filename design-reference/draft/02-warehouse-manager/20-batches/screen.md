# WM-20 — Batches and expiry
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** 2.20, batch blocking and recall (P1)
**Existing route:** src/app/(company)/workspace/[companySlug]/batches

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Sell goods before they expire, and take expired goods off the shelf.

## Endpoints
none — gap. Everything on this screen is marked ⚠ below.

## On this screen
- A batch opens WM-21
- Remove expired pieces → quarantine, WS-19
- Offer it to shops → SH-06
- Move it → WM-22
- Today the only backed part is `nextExpiryDate` and `isExpiringSoon` in `GET /inventory`

## States
- **Empty:** “No batches. Products without expiry are not listed here.”
- **Loading:** Rows with grey bars.
- **Error:** Message and Try again.
- **Permission denied:** Staff and suppliers do not have this page.
- **Role difference:** A manager sees their warehouse. The owner sees both and can filter.

## The four variations
1. **Table by date** — Soonest first. A small bar and words tell how long is left. The value stands at the end of the row.
2. **Timeline** — Batches as marks on a 30-day line. The pink line is today, the number is the free pieces.
3. **By urgency** — Expired, next 2 weeks, 2 to 4 weeks. Each group shows what it is worth.
4. **Money at risk** — Starts with the loss. Batches in order of value, and three ways to act on the chosen one.

## Open questions
- ⚠ no endpoint for a list of batches (P1, INV-4). **Taken:** drawn from the PRD. It needs a batch list with expiry, free pieces, shelf and value.
- When is a batch “soon”? **Taken:** 30 days, the same as `isExpiringSoon` in the demo data.
- Can expired pieces still be sold by mistake? **Taken:** no. They never count as free.
