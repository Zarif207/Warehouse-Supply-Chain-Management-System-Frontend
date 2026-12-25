# CO-01 — Sign up
**Group:** 01-company · **Role:** Future owner · **Flow:** F2, step 1
**Existing route:** src/app/(public)/register-company

![The four variations](sheet.png)

Signed-out page, so there is no app shell. Drawn in the four signed-out frames of `_shell/auth.mjs`; frame n is variation n on every signed-out page.

## Purpose
Create a personal login so the person can start a company and its free trial.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| POST | `/api/v1/auth/sign-up/email` | Sends `name`, `email`, `password` and a `callbackURL`. Creates the user and sends the verification email. |

## On this screen
- Name → `name`, because emails and records show it
- Email → `email`
- Password → `password`, at least 12 characters, checked on the page and by the server (AUTH-1)
- Submit, terms, and a link to log in
- Company name is **not** asked here. It is asked once, in CO-06

## States
- **Empty:** The form itself, with the cursor in Name.
- **Loading:** The button shows progress and cannot be pressed twice.
- **Error:** 422 shows the message under its field. An email that is already used returns the same success, so the next page also offers log in and reset. 429 says how long to wait.
- **Permission denied:** Not possible. A person who is already logged in goes to their dashboard.
- **Role difference:** None. An invited person arrives through CO-13 with the email already filled in.

## The four variations
1. **Form beside the yard** — A plain form on white; the isometric yard from the home page fills the dark side with the product promise.
2. **Card on the dotted dark** — One centred card. Four floating chips tell the whole business story from order to payment without a line of marketing copy.
3. **Warehouse picture and live rules** — The warehouse picture leads. Password rules tick off as they are met instead of a strength bar.
4. **The five steps first** — The left side shows what happens after this form, so the person knows how long setup takes before typing.

## Open questions
- Today’s register page asks for a company name that nothing saves, and not for the person’s name, which the API needs. **Taken:** asked for the name and left the company to CO-06.
- Google sign-in is planned for later (P1) and is not in the contract. **Taken:** not drawn.
