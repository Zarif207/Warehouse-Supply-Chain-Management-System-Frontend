# CO-11 — Invite a team member
**Group:** 01-company · **Role:** Owner · **Flow:** F5, steps 1–3
**Existing route:** src/app/(company)/workspace/[companySlug]/employees

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Give a new person exactly the access they need, and send them a link.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/members/invitations` | Sends `name`, `email`, `role`, `warehouseIds`, `canApprovePo`, `approvalLimitAmount`. Returns the member and `inviteUrl` for CO-12. |
| GET | `/api/v1/warehouses` | The list under “Works in”: `name`, `code`. |

## On this screen
- Name, email
- Role: Manager or Warehouse staff. Owner cannot be chosen
- Works in: one or more warehouses, required
- Can approve purchase orders: only for a manager, and then an amount above 0 is required
- Variation 4 calls the endpoint once for each row and marks each row sent or failed

## States
- **Empty:** Blank form with one warehouse already chosen when only one exists.
- **Loading:** Send shows progress and stays locked.
- **Error:** 409: “This person is already in your team”, under Email. 422 shows under the field. If the email cannot be sent, the link still appears in CO-12.
- **Permission denied:** Only the owner can open it.
- **Role difference:** Approval fields are hidden for Warehouse staff.

## The four variations
1. **One dialog** — Everything in one compact dialog over the team list. The approval limit opens only when Manager is chosen.
2. **Side panel** — The same fields in one narrow column with room for longer role descriptions. The team list stays in view.
3. **Four questions and the email** — A full page of four plain questions. The email the person will receive is written live on the right.
4. **The whole team in one table** — Three people in three rows with one send button, and the two roles explained below. Made for the first day.

## Open questions
- Today’s dialog still has “takes sales orders” and “adds shops” switches. The flow says they must go, and the request has no such fields. **Taken:** removed them.
- Is there a limit on people during the trial? The contract does not return it here. **Taken:** the refusal message from the server is shown as it is.
