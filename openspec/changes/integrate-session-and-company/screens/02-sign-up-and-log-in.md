# Module 2. Sign up and log in

Screens in this change: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 2.1 Sign up

| | |
|---|---|
| Chosen option | 3. Warehouse picture and live rules |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/01-register/sheet.png) `design-reference/draft/01-company/01-register/sheet.png` |
| Owner's instruction | All inputs and buttons rounded. Remove the "© 2026 StockFlow" line. Move "Already have an account? Log in" from the top to the bottom. |
| Route | `/register-company` (existing); links "Start free trial" lead here |
| Opens as | page |
| Who | Public |
| Missing APIs | None |

**Layout, top to bottom**

1. Left half: warehouse picture, logo, "Know your stock from day one"
2. Right half: title and "Your trial is free for 30 days"
3. Name, Email, Password as rounded fields
4. Rules that tick while typing: 12 characters or more; not your name or email
5. Button "Create my account" at full width
6. Below the button: "Already have an account? Log in"

**Phone:** The picture half disappears, the logo stands above the form.

**Shared components:** `BaseButton`, `BaseImage`, `SmoothResizeWrapper`, `ShowIf`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /auth/sign-up/email` | `name`, `email`, `password`, `callbackURL` | creates the person and sends the email |

**States**

- Loading: The button shows progress and cannot be pressed twice
- Empty: Cursor in Name
- Error: 422 or 400 under the field; 429 says to wait; a known email gives the same answer, so nothing is revealed
- No permission: A signed-in person goes to their start page

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `Check`, `Eye`, `EyeOff`

**Left out of the drawing**

- "© 2026 StockFlow"
- Log in link at the top (moved to the bottom)
- Company name (asked once in 3.1)

## 2.2 Verify email

| | |
|---|---|
| Chosen option | 2. The address in a box |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/02-verify-email/sheet.png) `design-reference/draft/01-company/02-verify-email/sheet.png` |
| Owner's instruction | Remove the floating cards around the box ("Account created", "Next: your company"). |
| Route | `/verify-email` (new public route) |
| Opens as | page |
| Who | Public |
| Missing APIs | None |

**Layout, top to bottom**

1. One white card in the middle with an envelope mark and "Confirm it is you"
2. The address in a box with "Change" beside it
3. Button "Open my email"
4. "Nothing yet? Send again in 0:42"
5. "Confirmed already? Log in"
6. After the link opens, the same card says "Your email is confirmed" with "Log in"

**Phone:** The card fills the width; the button stays at its place.

**Shared components:** `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /auth/send-verification-email` | `email`, `callbackURL` | Send again |
| `GET /auth/verify-email` | `token`, `callbackURL`, `status` | the link in the email |

**States**

- Loading: "Confirming your email" without buttons
- Empty: Opened without an address: a field for the email and "Send the link"
- Error: INVALID_TOKEN or TOKEN_EXPIRED: "This link no longer works" with Send again; 429 keeps the countdown
- No permission: Not possible, the page is public

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `MailCheck`, `Pencil`

**Left out of the drawing**

- The floating cards "Account created" and "Next: your company"

## 2.3 Log in

| | |
|---|---|
| Chosen option | 1. Plain form beside the yard ("Welcome back") |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/03-log-in/sheet.png) `design-reference/draft/01-company/03-log-in/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/login` (existing) |
| Opens as | page |
| Who | Public |
| Missing APIs | None |

**Layout, top to bottom**

1. Left half white: "Welcome back", "Log in to your warehouse"
2. Email, Password
3. Row: switch "Keep me logged in" and link "Forgot password?"
4. Button "Log in" at full width
5. Below: "New to StockFlow? Start free trial"
6. Right half dark with dots: "Every order and every shelf, one login."

**Phone:** Only the form half, logo above it.

**Shared components:** `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /auth/sign-in/email` | `email`, `password`, `rememberMe` | sign in |
| `GET /auth/get-session` | `session.activeCompanyId` | skip the form when signed in |
| `GET /me` | `user.isPlatformAdmin`, `memberships`, `supplierCompanies`, `activeCompanyId` | decides the start page: platform, portal, workspace, or 3.1 when there is none |

**States**

- Loading: The page waits for the session check before the form shows
- Empty: Cursor in Email
- Error: 401: "Email or password is not right"; EMAIL_NOT_VERIFIED: link to 2.2; 429: wait
- No permission: A member of a suspended company signs in and then reads why it is paused

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-17 Choice cards and toggles, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `Eye`, `EyeOff`

**Left out of the drawing**

- "© 2026 StockFlow", as on 2.1
- Demo login buttons (listed in missing-apis.md, no screen chosen)

## 2.4 Forgot password

| | |
|---|---|
| Chosen option | 1. One field beside the yard |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/04-forgot-password/sheet.png) `design-reference/draft/01-company/04-forgot-password/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/forgot-password` (existing) |
| Opens as | page |
| Who | Public |
| Missing APIs | None |

**Layout, top to bottom**

1. Left half: "Forgot your password?" and one line
2. Email field
3. Button "Send the link"
4. Text button "Back to log in"
5. After sending, the same place says "Check your email" with Send again after a pause
6. Right half dark: "Back to work in a minute."

**Phone:** Only the form half.

**Shared components:** `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /auth/request-password-reset` | `email`, `redirectTo`, `status`, `message` | same answer for known and unknown addresses |

**States**

- Loading: The button shows progress
- Empty: The email typed on 2.3 is filled in
- Error: 400 under the field; 429 says to wait
- No permission: Not possible, the page is public

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `ArrowLeft`, `MailCheck`

**Left out of the drawing**

- "© 2026 StockFlow", as on 2.1

## 2.5 Reset password

| | |
|---|---|
| Chosen option | 3. Rules that tick, with an error |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/05-reset-password/sheet.png) `design-reference/draft/01-company/05-reset-password/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/reset-password` (existing, token in the query) |
| Opens as | page |
| Who | Public, with a token |
| Missing APIs | None |

**Layout, top to bottom**

1. White card in the middle: "Choose a new password"
2. New password
3. Rule that ticks: 12 characters or more
4. "Type it again" with "The two passwords are different" while they differ
5. Button "Save and log in"
6. Small text for shared computers

**Phone:** The card fills the width.

**Shared components:** `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /auth/reset-password` | `newPassword`, `token` | saves the password |

**States**

- Loading: The button shows progress
- Empty: Opened without a token: "This link is incomplete" with a button to 2.4
- Error: INVALID_TOKEN: "This link was used or is too old" with a button to 2.4; short password under the field
- No permission: Not possible, the token is the permission

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `Check`, `Eye`, `EyeOff`

**Left out of the drawing**

- Avatar, name and email of the account and the rule "Different from your email" (the token does not return them)
- "© 2026 StockFlow", as on 2.1

## 2.6 Choose a workspace

| | |
|---|---|
| Chosen option | 4. A menu, not a page |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/09-choose-workspace/sheet.png) `design-reference/draft/01-company/09-choose-workspace/sheet.png` |
| Owner's instruction | Switching company is a menu, not a separate page. |
| Route | menu in the app frame (1.1); no page of its own |
| Opens as | menu |
| Who | Every person with a membership or a supplier link |
| Missing APIs | None |

**Layout, top to bottom**

1. Opens from the company name on top of the section panel
2. Search field when there are more than seven companies
3. One row per company: letters, name, role and warehouses, check mark on the current one
4. A paused company is grey with the pill "Paused"
5. A second heading "You supply" for supplier companies
6. Below a line: "Start your own company" and "Log out"

**Phone:** The menu opens as a drawer from "More".

**Shared components:** `ShowIf`, `BaseButton`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `memberships.company.name`, `memberships.company.status`, `memberships.role`, `memberships.warehouses`, `supplierCompanies.name`, `activeCompanyId` | rows |
| `POST /me/switch-company` | `companyId`, `activeCompanyId` | switch |
| `POST /auth/sign-out` | `success` | Log out |

**States**

- Loading: The pressed row shows progress, the page behind stays
- Empty: One company: the menu shows it and the two actions
- Error: 403: "You no longer work for this company", and the list is read again
- No permission: A paused company cannot be pressed

**Patterns:** UI-06 Buttons, UI-13 Menu, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-28 App frame

**Icons (lucide-react):** `ChevronsUpDown`, `Check`, `Plus`, `LogOut`, `Search`

## 2.7 Accept an invitation

| | |
|---|---|
| Chosen option | 3. Ask first, then split |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/13-accept-invitation/sheet.png) `design-reference/draft/01-company/13-accept-invitation/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/invitation` (existing, token in the query) |
| Opens as | page |
| Who | The invited person |
| Missing APIs | None |

**Layout, top to bottom**

1. White card: letters of the company, "City Traders is waiting for you"
2. Facts: invited address, works until
3. Two buttons: "I am new here" and "I already have a login"
4. After the choice the card grows to the sign-up or log-in fields, with the email fixed
5. Signed in with the right address: one button "Join City Traders"
6. Line: "Not for you? Close this page."

**Phone:** The card fills the width, buttons at full width.

**Shared components:** `BaseButton`, `ShowIf`, `CustomSuspense`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `POST /invitations/lookup` | `token`, `kind`, `companyName`, `invitedEmail`, `expiresAt` | the card |
| `POST /auth/sign-up/email` | `name`, `email`, `password`, `callbackURL` | new person; 2.2 follows and comes back here |
| `POST /auth/sign-in/email` | `email`, `password` | existing login |
| `POST /invitations/accept` | `token`, `kind`, `activeCompanyId` | join |

**States**

- Loading: Company line and facts are skeletons
- Empty: No token: "Open the link from your email again"
- Error: 404: not valid; 410: ended, ask the owner for a new one; 403: another address is signed in, with "Log out and try again"
- No permission: Only the invited address can accept

**Patterns:** UI-06 Buttons, UI-07 Form field, UI-15 Facts, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion, UI-29 Sign-in pages

**Icons (lucide-react):** `Building2`, `ArrowRight`

**Left out of the drawing**

- Role and warehouse (the lookup does not return them)
- "© 2026 StockFlow", as on 2.1
