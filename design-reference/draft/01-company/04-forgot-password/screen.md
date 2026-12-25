# CO-04 — Forgot password
**Group:** 01-company · **Role:** Everyone with a login · **Flow:** F2, alternative: forgotten password
**Existing route:** src/app/(public)/forgot-password

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Get a link by email to choose a new password.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/auth/request-password-reset` | Sends `email` and `redirectTo`. Returns `status` and a `message`, the same for known and unknown addresses. |

## On this screen
- Email → `email`, carried over from the login page when it was typed there
- The answer after sending replaces the form on the same page
- Resend with a pause, because the server limits tries (429)
- Back to CO-03

## States
- **Empty:** The form, with the cursor in Email.
- **Loading:** The button shows progress.
- **Error:** An invalid address shows under the field. 429 says how long to wait. The page never says that an address is unknown.
- **Permission denied:** Not possible, the page is public.
- **Role difference:** None.

## The four variations
1. **One field beside the yard** — The question, the field, the button and the way back. Nothing else.
2. **Explains the privacy rule** — A centred card that says why the answer never tells whether an account exists.
3. **The answer after sending** — Drawn at the moment after the button: the same page turns into a three-step guide and a resend button.
4. **With help for a lost mailbox** — Shows the three steps on the left and, under the form, what to do when the email address itself is gone.

## Open questions
- How long does the reset link work? The flow does not say. **Taken:** the page says “works once” and gives no time.
- A person who lost their mailbox has no path in the flows. **Taken:** told them to ask the owner for a new invitation. An owner in that position must write to support.
