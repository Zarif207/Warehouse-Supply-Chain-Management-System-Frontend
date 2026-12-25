# CO-05 — Reset password
**Group:** 01-company · **Role:** Everyone with a login · **Flow:** F2, alternative: forgotten password
**Existing route:** src/app/(public)/reset-password

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Choose a new password with the link from the email.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/auth/reset-password` | Sends `newPassword` and the `token` from the link. |

## On this screen
- New password → `newPassword`, at least 12 characters
- The second field is checked on the page only and is never sent
- After saving: a short success message, then CO-03 with the email filled in

## States
- **Empty:** Opened without a token: explain that the link is incomplete and offer CO-04.
- **Loading:** The button shows progress.
- **Error:** 400 means the link was used or is too old: explain it and offer a new link. Too short a password shows under the field.
- **Permission denied:** Not possible, the token is the permission.
- **Role difference:** None.

## The four variations
1. **Two fields and a bar** — New password, the same again, and a strength bar. The dark side gives one piece of advice.
2. **One field you can read** — No second field: the eye shows the password instead, with its length counted. Fewer mistakes on a phone keyboard.
3. **Rules that tick, with an error** — Shows whose account it is and ticks each rule. Drawn while the two fields still differ.
4. **Last step of four** — Shows progress from email to login and warns that other devices need a new login.

## Open questions
- Variation 3 shows the name and email of the account. The reset token does not return them, so ⚠ no endpoint provides this. **Taken:** drawn. Without it, that line goes away.
- Does a new password log out other devices? The flow does not say. **Taken:** variation 4 says so, because it is the safer behaviour.
