# WS-02 — My tasks
**Group:** 03-warehouse-staff · **Role:** Staff · **Flow:** F18, step 2
**Existing route:** src/app/(company)/workspace/[companySlug]/my-tasks

![The four variations](sheet.png)

![The same four on a phone](sheet-mobile.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See all work that is assigned to me or open in my warehouse, and start it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/tasks` | `receiving[]`, `picking[]` and `deliveries[]` in one call, with `lateDays`, status, shop, pieces and amount. |

## On this screen
- Count → WS-04
- Start or Continue → WS-11
- Deliver → WS-16
- A manager also sees orders to approve and to confirm here

## States
- **Empty:** “All done.” with the time of the last finished task.
- **Loading:** Grey rows.
- **Error:** Message and Try again.
- **Permission denied:** Not possible.
- **Role difference:** Staff see only their own deliveries.

## The four variations
1. **One list** — All tasks in one table, late ones first, with a tab for each kind and a button in every row.
2. **Three columns** — Receive, pick, deliver as three stacks of cards. Progress shows on the card.
3. **Checklist** — Late, today, on the road. Written as sentences to tick off, with what is already done at the side.
4. **One task at a time** — The current task fills the page. The rest waits in a queue.

**On the phone** (`sheet-mobile.png`, 390x844)

1. **One list** — Chips for the kinds, seven tasks on one screen.
2. **Three columns** — One stack at a time with a switch.
3. **Checklist** — Late first, then today.
4. **One task at a time** — The task and the next two.

## Open questions
- Putaway is not in the answer of `GET /tasks`. **Taken:** it is reached from Home and the menu. It should be a task too.
- “Done today” in variation 3. **Taken:** ⚠ no endpoint for finished tasks.
- Is picking assigned to one person? **Taken:** the contract has `assignedTo` in the demo data only. Every staff member of the warehouse sees every order.
