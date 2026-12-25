# WM-21 — Batch detail and recall
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** 2.20, batch blocking and recall (P1)
**Existing route:** src/app/(company)/workspace/[companySlug]/batches/[batchId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Stop a bad batch in seconds and find every piece of it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/stock-movements` | The journey. `search` with the batch number gives the receive, the putaway, the dispatch and the return. |

⚠ The journey can be read from movements. Blocking and the recall list have no endpoint.

## On this screen
- Block → free pieces go to zero in this batch
- Called: who and when is kept
- Allow it again asks for a reason
- Send back → WS-19

## States
- **Empty:** No shop got it: “All pieces are still here.”
- **Loading:** The name shows, numbers are grey.
- **Error:** Message and Try again.
- **Permission denied:** Staff can see that a batch is blocked, not change it.
- **Role difference:** Owner and manager.

## The four variations
1. **Where it is now** — One bar for 100 bottles in three parts. Shops to call and the history below.
2. **Map of the journey** — From the supplier through the warehouse to the shop. The thickness of a line follows the number of pieces.
3. **Recall in four steps** — Stop, find, call, send back. The page tells Sadia what to do next and keeps score.
4. **The moment before** — The batch is still good. Reason, note, and what happens to 70 pieces and one shop.

## Open questions
- ⚠ no endpoint to block a batch, to allow it again, or for the list of shops (P1, INV-4). **Taken:** drawn from the PRD. Movements know the sales order, so the shops can be found.
- This screen shows the batch after SO-5531 was delivered. **Taken:** 70 on the shelf, 20 with the shop, 10 sent back: 100.
- Where is “called” stored? **Taken:** on the recall, with name and time. It needs a field.
