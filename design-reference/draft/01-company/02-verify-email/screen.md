# CO-02 — Verify email
**Group:** 01-company · **Role:** Everyone with a login · **Flow:** F2, steps 2–3
**Existing route:** src/app/(public)/verify-email

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Prove that the email belongs to the person, because nobody can log in before that.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/auth/verify-email` | Reads `token` from the emailed link. Success shows the confirmed message; 400 or 401 shows the used-link message. |
| POST | `/api/v1/auth/send-verification-email` | Sends `email` and `callbackURL` when the person asks for a new link. |

## On this screen
- The email address that was used, carried over from CO-01
- Send again, with a pause between tries because the server limits them (429)
- Change address, which returns to CO-01
- After the link opens, the same frame says “Your email is confirmed” with a button to log in

## States
- **Empty:** Opened without an address or token: ask for the email and offer to send a link.
- **Loading:** After the link opens: “Confirming your email” with a progress line, no buttons.
- **Error:** 400 or 401 means the link was used or replaced. 429 shows the time to wait. 500 keeps the address and offers to try again.
- **Permission denied:** Not possible, the page is public.
- **Role difference:** An invited person returns to CO-13 after confirming. A new owner goes to CO-06.

## The four variations
1. **One icon, one step** — The address repeated in a sentence, one button to open the mailbox and a resend button that counts down. Very little to read.
2. **The address in a box** — The address itself is the centre of the card with Change right beside it, because a typing mistake is the usual reason nothing arrives.
3. **Live waiting** — A progress line shows that the page is checking and will move on alone. Three things to check sit on the picture.
4. **Shows the email to look for** — Draws the email as it appears in the inbox beside the five setup steps, for people who do not know what to look for.

## Open questions
- Variation 3 checks by itself whether the email is confirmed. `GET /auth/get-session` cannot tell before login, so ⚠ no endpoint covers live checking from another device. **Taken:** drawn as an option. Without it, the page waits for the person to press Log in.
- How long is a link valid? The flow does not say. **Taken:** the page never prints a number of hours.
- The API answers a resend the same way for an unknown address. **Taken:** the page says “if this address has an account” only in the resend message.
