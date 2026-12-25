# CO-13 — Accept an invitation
**Group:** 01-company · **Role:** Manager, Staff · **Flow:** F5, steps 4–5
**Existing route:** src/app/(public)/invitation

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Join the company with the invited email address.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/invitations/lookup` | Sends `token`. Returns `kind`, `companyName`, `invitedEmail`, `expiresAt`. |
| POST | `/api/v1/invitations/accept` | Sends `token` for the logged-in person. Returns the memberships and `activeCompanyId`. |
| POST | `/api/v1/auth/sign-up/email` | A new person: `name`, the invited `email`, `password`. |
| POST | `/api/v1/auth/sign-in/email` | Someone who already has a login. |

## On this screen
- Company: `companyName`
- Fixed email: `invitedEmail`
- End of the link: `expiresAt`
- A new person confirms the email (CO-02) and then returns here to accept
- After accepting: the dashboard of the role

## States
- **Empty:** No token in the address: “Open the link from your email again”.
- **Loading:** The company block is grey while the link is looked up.
- **Error:** 404: the link is not valid. 410: it has ended or was used; ask the owner to send a new one. 403: a different email is logged in (variation 4).
- **Permission denied:** Only the invited email can accept.
- **Role difference:** `kind = SUPPLIER` shows the supplier version, SU-05.

## The four variations
1. **New person: join in one form** — Email is fixed, so a new person types only a name and a password. Joining follows the email confirmation.
2. **Already logged in: one button** — For someone who has a login and is logged in with the right address. One question, one button.
3. **Ask first, then split** — Shows the invitation as a small card and asks “new here, or already have a login?” before any field.
4. **Wrong account, solved in place** — Drawn when another person is logged in on the same computer. Says which address is needed and lets them log in here.

## Open questions
- The lookup does not return the role or the warehouse, so a person cannot see what they will be before accepting. ⚠ no endpoint. **Taken:** left both out.
- A new person has to confirm the email before accepting, although the link already proves the address. **Taken:** followed AUTH-2: the email is confirmed first.
