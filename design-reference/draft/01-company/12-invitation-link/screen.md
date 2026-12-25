# CO-12 — Invitation link and resend
**Group:** 01-company · **Role:** Owner · **Flow:** F5, step 3 and its alternatives
**Existing route:** src/app/(company)/workspace/[companySlug]/employees

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Get the invitation to the person when email fails, and replace a link that has ended.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/members/invitations` | The answer holds `inviteUrl` and `invitation.expiresAt`. This is the only time the link is known. |
| POST | `/api/v1/members/invitations/{id}/resend` | Makes a new `inviteUrl` and ends the old one. Works for `PENDING` and `EXPIRED`. |

## On this screen
- `inviteUrl` with Copy
- End of the link: `invitation.expiresAt`
- WhatsApp, text message and print hand the link to the device. They need no endpoint
- Resend, with a clear sentence about the old link

## States
- **Empty:** Opened later without a link: “The link was shown once. Make a new one.”
- **Loading:** Copy and Send show progress.
- **Error:** 404 or 409 on resend: the person has already joined, so the row changes to Active.
- **Permission denied:** Owner only.
- **Role difference:** None.

## The four variations
1. **Success dialog with the link** — Right after inviting: a clear success, the link with Copy, and three ways to send it. Closing means the link is gone.
2. **Dark bar above the list** — No dialog. The link sits in a bar over the team list, and Jamal’s new row is marked below it.
3. **A page for the invitation** — Link, square to scan and a small history: invited, sent, waiting. Good when the person stands next to you.
4. **Resend, with what changes** — Drawn for Kajol, whose link has ended. Says plainly that the old link dies before a new one is made.

## Open questions
- “Email sent” is known only as far as the server accepted it. The contract returns no delivery status. **Taken:** the page never says “delivered”.
- The flow calls the page `/invitation`, the link in `mock-data` uses `/invite`. **Taken:** drawn with `/invite?token=`. CO-13 lives at the existing `/invitation` route.
