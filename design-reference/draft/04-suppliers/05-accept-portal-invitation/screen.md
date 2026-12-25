# SU-05 — Supplier accepts the invitation
**Group:** 04-suppliers · **Role:** Supplier · **Flow:** F6, steps 4–5
**Existing route:** src/app/(public)/invitation

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Connect the login of the supplier with this company.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/invitations/lookup` | Sends `token`. Returns `kind` SUPPLIER, `companyName`, `invitedEmail` and `expiresAt`. |
| POST | `/api/v1/invitations/accept` | Returns `supplierCompanies[]` and `activeCompanyId`. |
| POST | `/api/v1/auth/sign-up/email` | New person: name, the invited email and a password. |
| POST | `/api/v1/auth/sign-in/email` | Existing login. |

## On this screen
- After accepting → SU-06 with City Traders open
- A new person confirms the email first (CO-02)

## States
- **Empty:** No token: “Open the link from your email again”.
- **Loading:** Grey company block.
- **Error:** 410: “This invitation has ended. Ask City Traders for a new one.” 403: another address is logged in.
- **Permission denied:** Only the invited address.
- **Role difference:** A team member who opens a supplier link sees CO-13 rules.

## The four variations
1. **Log in and accept** — For the usual case here: the address already has a login.
2. **Already logged in: add a company** — One question and one button. Shows that both companies stay apart.
3. **New person** — Creates the login in one form, with an order at the left as an example of what comes.
4. **What you get** — Three plain reasons at the left, login at the right, for someone who has never heard of StockFlow.

## Open questions
- The page does not know if the address already has a login. **Taken:** ⚠ the lookup does not say it. Variations 1 and 4 start with login and offer to create one.
- The name of the other distributor. **Taken:** Meghna Distributors, one of the companies on the platform. Variation 2 can show it because the person is logged in (`supplierCompanies`).
