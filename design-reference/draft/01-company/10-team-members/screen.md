# CO-10 — Team members
**Group:** 01-company · **Role:** Owner · **Flow:** F5, steps 1 and 5
**Existing route:** src/app/(company)/workspace/[companySlug]/employees

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
See who has access, to which warehouse and up to what amount, and chase invitations.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/members` | `name`, `email`, `role`, `status`, `warehouses`, `canApprovePo`, `approvalLimitAmount`, `lastActiveAt`, `openTasks`, `uncollectedCash`, `invitation.status`, `invitation.expiresAt`. Filters: `status`, `role`, `search`. |
| POST | `/api/v1/members/invitations/{id}/resend` | Resend in a row or in the band. Returns the new `inviteUrl` once. |

## On this screen
- Person: `name`, `email`
- Approval: `canApprovePo` with `approvalLimitAmount`
- Last active: `lastActiveAt`; for invited people the end of the link instead
- Cash to hand over: `uncollectedCash`
- Actions: invite (CO-11), resend (CO-12), change access (CO-14)
- Variation 4 resends to two people by calling the endpoint twice

## States
- **Empty:** Only the owner exists: “Invite your first person”, with the roles explained.
- **Loading:** Ten grey rows in the shape of the chosen layout.
- **Error:** The list keeps its last rows and shows a retry line on top.
- **Permission denied:** Managers and staff do not see Team in the menu. A direct link shows “Ask your owner”.
- **Role difference:** Owner only.

## The four variations
1. **One table for everyone** — Role, warehouse, approval limit, status and last active side by side. Resend sits in the row of anyone who has not joined.
2. **By warehouse** — People stand under the warehouse they work in, manager first. Answers “who runs Chattogram?” without a filter.
3. **List and profile** — Pick a name on the left and read everything on the right: access, open tasks and cash still to hand over.
4. **Cards, with the unfinished invitations first** — A band at the top names the people who have not joined and resends in one click. Everyone else is a card.

## Open questions
- What Jamal “can do” in variation 3 comes from the role, not from the API. **Taken:** written as fixed text for each role.
- The contract also returns `isSalesRep` and `canAddShops`, which the business flow has dropped. **Taken:** left them out of the list.
