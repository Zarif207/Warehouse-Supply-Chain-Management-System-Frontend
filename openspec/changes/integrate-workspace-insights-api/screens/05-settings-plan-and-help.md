# Module 5. Settings, plan and help

Screens in this change: 5.1, 5.2, 5.3. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 5.1 Company settings

| | |
|---|---|
| Chosen option | 1. Label left, fields right |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/15-company-settings/sheet.png) `design-reference/draft/01-company/15-company-settings/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/workspace/[companySlug]/settings` (existing) |
| Opens as | page |
| Who | Owner |
| Missing APIs | API-5-1 |

**Layout, top to bottom**

1. Header panel: "Company settings", Cancel and Save (off until something changed)
2. One panel with rows, label and explanation left, fields right
3. Name: letters of the company and the name field
4. How to reach you: phone and email
5. Address, "Printed at the top of every invoice": address and city
6. Expiry warning: days before the expiry date
7. Web address: fixed, as text

**Phone:** Label above its fields; Save in the bottom bar.

**Shared components:** `CustomSuspense`, `BaseButton`, `ShowIf`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `memberships.company.name`, `memberships.company.slug` | name and web address before the rest is there |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-1 Read and change the company: all other values and Save

**States**

- Loading: Rows and labels stay, fields are skeletons
- Empty: Missing phone, email or address show an empty field
- Error: The typed values stay, message under the field
- No permission: Manager and staff: AccessDenied; Settings is not in the menu

**Patterns:** UI-01 Page header panel, UI-06 Buttons, UI-07 Form field, UI-21 Empty, loading, error, not allowed, UI-22 Action bar, UI-27 Motion

**Icons (lucide-react):** `Lock`

**Added by plan**

- Row "Expiry warning" (the PRD lets the owner change the 30 days)

**Left out of the drawing**

- "Upload a logo"

## 5.2 Plan and trial

| | |
|---|---|
| Chosen option | 4. The 30 days as a calendar |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/16-plan-and-trial/sheet.png) `design-reference/draft/01-company/16-plan-and-trial/sheet.png` |
| Owner's instruction | Combine two options: the overview banner at the top comes from option 2 (One clear answer), the body below it from option 4. |
| Route | `/workspace/[companySlug]/settings/subscription` (existing) |
| Opens as | page |
| Who | Owner |
| Missing APIs | API-5-2, API-5-3 |

**Layout, top to bottom**

1. Dark banner with dots (from option 2): "22 days left in your trial", one line naming the plan that fits, one button "Continue with Business", price beside it
2. Panel "Your 30 days": 30 squares, used in ink, today in primary, left in grey; legend with the number of days
3. Time line in the same panel: trial started, warehouses added, trial ends, plan begins
4. Side: "Your limits in the trial" with bars for warehouses and people, "Suppliers do not count as people."
5. Two plan cards with limits and price
6. Line "Not sure? Ask us from Help."

**Phone:** Squares 7 in a row; plan cards under each other; the button of the banner at full width.

**Shared components:** `CustomSuspense`, `BaseButton`, `ShowIf`, `MultipageModal`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `memberships.company.name`, `memberships.company.status` | company name and paused state |
| `GET /warehouses` | `name`, `createdAt` | warehouses on the time line |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-2 Read the subscription: days, limits, status
- API-5-3 List the plans and choose one: plans and the change

**States**

- Loading: Banner frame and squares as skeletons
- Empty: Not possible: there is always a trial or a plan
- Error: "We could not read your plan. Nothing has changed." and Try again
- No permission: Manager and staff: AccessDenied

**Patterns:** UI-01 Page header panel, UI-04 Number card, UI-06 Buttons, UI-10 Short question, UI-17 Choice cards and toggles, UI-19 Time line, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Check`, `CalendarDays`

**Added by plan**

- Short question before changing the plan, saying that payment runs in test mode

**Left out of the drawing**

- Second button "Choose a plan" (one main action, in the banner)

## 5.3 Help and report a problem

| | |
|---|---|
| Chosen option | 3. Panel on the page you are on |
| Drawing | [sheet.png](../../../../design-reference/draft/01-company/18-help/sheet.png) `design-reference/draft/01-company/18-help/sheet.png` |
| Owner's instruction | Opens as a drawer on the page the person is on. |
| Route | every signed-in page; /workspace/[companySlug]/help opens the same drawer on the dashboard |
| Opens as | drawer |
| Who | Everyone signed in |
| Missing APIs | API-5-4 |

**Layout, top to bottom**

1. Title "Help", switch: Answers, Report a problem, Your reports
2. Answers: short questions for this page first, each opens in place
3. Report: chips "Does not work", "Wrong number", "Too slow", "I am lost"; "What went wrong?"; "Tell us more"; "Add a screenshot"
4. Quiet box "We add this for you": page, company, warehouse, time
5. Your reports: subject, pill, last answer; opens the talk with a reply field
6. Footer: Cancel, Send report

**Phone:** Full width; the camera or gallery of the phone gives the screenshot.

**Shared components:** `Drawer`, `SmoothResizeWrapper`, `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `BaseImage`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `user.name`, `memberships.company.name`, `memberships.warehouses` | the box "We add this for you" |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-5-4 Report a problem and read the answers: send, list, reply

**States**

- Loading: Answers are fixed text and show at once; reports are skeletons
- Empty: "You have not reported anything"
- Error: The typed text stays, with Try again
- No permission: Open to every role, also after the trial ended

**Patterns:** UI-05 Status pill, UI-06 Buttons, UI-07 Form field, UI-08 Drawer, UI-15 Facts, UI-16 Switch between views, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `CircleHelp`, `ImagePlus`, `Send`, `ChevronDown`

**Added by plan**

- "Answers" and "Your reports" (the PRD asks for both; from options 1 and 2)
- "Add a screenshot" (PRD, Help and support)
