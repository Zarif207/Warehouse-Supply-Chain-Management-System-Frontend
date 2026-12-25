# CO-03 — Log in
**Group:** 01-company · **Role:** Everyone with a login · **Flow:** F2, steps 4–5
**Existing route:** src/app/(public)/login

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Let a known person in and send them to the right first page.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/auth/sign-in/email` | Sends `email`, `password`, `rememberMe`. 403 means the email is not confirmed. |
| GET | `/api/v1/auth/get-session` | Checks for a session before showing the form, and reads `activeCompanyId` after login. |
| GET | `/api/v1/me` | Reads `isPlatformAdmin`, `memberships` and `supplierCompanies` to choose the next page. |

## On this screen
- Email → `email`, password → `password`, keep me logged in → `rememberMe`
- After login: Platform Admin → PA-01, supplier → SU-06, one company → the dashboard of the role, more than one → CO-09, none → CO-06
- Links to CO-04 and CO-01
- Variation 3 keeps names and emails on the device only. No list of people comes from the server

## States
- **Empty:** The form, with the cursor in Email.
- **Loading:** The button shows progress. While the session is checked, the page stays blank for a moment instead of flashing the form.
- **Error:** 401: “Email or password is not right”, without saying which. 403: confirm your email, with Send again. 429: how long to wait.
- **Permission denied:** A member of a suspended company can log in and then sees the reason (`company.status = SUSPENDED`).
- **Role difference:** Same page for all. Only the page after it differs.

## The four variations
1. **Plain form beside the yard** — Email, password, keep me logged in. The headline can carry a line about the product or the day.
2. **With the unconfirmed email message** — The same short form, drawn with the most common refusal in place: the email is not confirmed yet, with Send again inside the message.
3. **Pick your name** — For the shared computer at a receiving desk: choose a name, then type only the password.
4. **Shows where each role lands** — The left side explains what each kind of person sees after logging in, so one page can serve four audiences.

## Open questions
- A session lasts 7 days. Does “Keep me logged in” off end it when the browser closes? **Taken:** yes, that is what `rememberMe: false` does.
- Is remembering names on a shared computer acceptable for privacy? **Taken:** drawn as an option, names only and stored on the device.
