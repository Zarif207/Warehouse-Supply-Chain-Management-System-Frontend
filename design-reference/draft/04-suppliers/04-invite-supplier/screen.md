# SU-04 — Invite a supplier to the portal
**Group:** 04-suppliers · **Role:** Owner · **Flow:** F6, step 3
**Existing route:** src/app/(company)/workspace/[companySlug]/suppliers/[supplierId]

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Give a supplier access to its own orders.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/suppliers/{id}/invitations` | No body. Returns `email`, `expiresAt` and `inviteUrl`. The link comes only once. |
| GET | `/api/v1/suppliers/{id}` | `email`, `contactPerson`, `phone` and `portalStatus`. |

## On this screen
- After sending the label changes to Invited
- Copy uses `inviteUrl`
- Rahim continues in SU-05

## States
- **Empty:** A supplier without email: the field is empty and asks for one.
- **Loading:** The button shows progress.
- **Error:** 409: “Fresh Foods already uses the portal.”
- **Permission denied:** A manager does not see the button.
- **Role difference:** Owner only.

## The four variations
1. **Small dialog** — Email and what Fresh Foods will see. Opens over the supplier page.
2. **With the email beside it** — Shows the exact email that Rahim gets.
3. **Link and QR code** — After sending: copy the link, send it by phone, or let Rahim scan it.
4. **Phone or portal** — Compares both ways of working before asking for the address.

## Open questions
- Who may invite suppliers (D5)? **Taken:** the owner only, as in the contract.
- Changing the email here. **Taken:** ⚠ no endpoint. The call takes no address and a supplier cannot be edited, so the field shows the saved one.
- An email for each new order (PO-8, P1). **Taken:** variation 4 mentions it. ⚠ not in the contract.
- Sending the invitation again. **Taken:** the same call is used. The contract does not say what happens to the old link.
