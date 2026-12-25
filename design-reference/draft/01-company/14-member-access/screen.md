# CO-14 — Member access and roles
**Group:** 01-company · **Role:** Owner · **Flow:** F5, rules; TEAM-7 and TEAM-8 (P1)
**Existing route:** src/app/(company)/workspace/[companySlug]/employees

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Change a person’s role, warehouse or approval limit, or stop their access.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/members` | All current values: `role`, `warehouses`, `canApprovePo`, `approvalLimitAmount`, `status`, `openTasks`, `uncollectedCash`. |
| GET | `/api/v1/warehouses` | The choices under “Works in”. |

⚠ Reading is backed. Saving a change of role, limit or status has no endpoint.

## On this screen
- Reading is backed by the list
- Save access ⚠ no endpoint
- Stop access ⚠ no endpoint
- Giving tasks to someone else, and marking cash as handed over ⚠ no endpoint
- The role table is fixed text from chapter 4 of the business flow

## States
- **Empty:** Not possible: the page needs a person.
- **Loading:** The person’s name shows first, fields are grey.
- **Error:** The panel keeps the typed values and shows the reason on top.
- **Permission denied:** Managers and staff do not see it.
- **Role difference:** The owner’s own access cannot be changed. For staff, the approval part is hidden.

## The four variations
1. **Side panel on the team list** — Role, warehouse, approval limit and Stop access in one column, with the list still visible.
2. **Roles compared** — A table of nine abilities against three roles. The approval row is the only one with a Change button, because only that is adjustable.
3. **Page with a list of changes** — A roomy page that shows old and new values side by side before saving, and says what the change does not touch.
4. **Leaving, step by step** — The moment a person leaves: open tasks and cash are settled first, then access stops.

## Open questions
- ⚠ no endpoint saves a change of role, warehouse, limit or status (TEAM-7 and TEAM-8 are P1). **Taken:** drawn in full, because the owner needs it as soon as someone leaves.
- What happens to open tasks and collected cash when a person leaves? The flow does not say. **Taken:** variation 4 asks for both to be settled first.
- Does a higher limit release orders that already wait for the owner? **Taken:** no, they stay with the owner.
