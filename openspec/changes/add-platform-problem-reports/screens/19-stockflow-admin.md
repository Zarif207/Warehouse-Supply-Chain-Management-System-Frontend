# Module 19. StockFlow admin

Screens in this change: 19.6, 19.7. The rules for every screen are in [design.md](../design.md); they are not repeated here.
Paths start with `/api/v1` unless they start with `/health`. Fields are named as in the backend's `openapi.json`; lists are inside `data`.

## 19.6 Problem reports

| | |
|---|---|
| Chosen option | 4. The open one first |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/06-problem-reports/sheet.png) `design-reference/draft/06-platform-admin/06-problem-reports/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/problem-reports` (existing) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | API-19-4 |

**Layout, top to bottom**

1. Header panel: "One problem waits for you", "It has waited 4 days"
2. Large card with the oldest open report: picture of the page or the screenshot, person, company, time, page, subject and message, answer field, "Send answer", "Mark as solved"
3. "Already answered": cards in two columns with subject, person, last answer, pill In progress or Solved

**Phone:** The open report, then the list; the answer in the bottom bar.

**Shared components:** `CustomSuspense`, `NoResultFoundWrapper`, `ShowIf`, `BaseButton`, `BaseImage`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /me` | `user.isPlatformAdmin` | guard of the page |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-19-4 Problem reports of all companies: everything on the page

**States**

- Loading: One large and two small card skeletons
- Empty: "No problems reported. Good."
- Error: ErrorState; a typed answer stays
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-04 Number card, UI-05 Status pill, UI-06 Buttons, UI-07 Form field, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Send`, `Check`, `Image`

**Added by plan**

- Chips Open, In progress, Solved (names of the PRD)

**Left out of the drawing**

- "Close without answer" is "Mark as solved"

## 19.7 Problem report detail

| | |
|---|---|
| Chosen option | 2. Large picture |
| Drawing | [sheet.png](../../../../design-reference/draft/06-platform-admin/07-problem-report/sheet.png) `design-reference/draft/06-platform-admin/07-problem-report/sheet.png` |
| Owner's instruction | None. Follow the drawing. |
| Route | `/platform/problem-reports/[reportId]` (existing) |
| Opens as | page |
| Who | Platform Admin |
| Missing APIs | API-19-4 |

**Layout, top to bottom**

1. Left panel: breadcrumb, subject, message, the screenshot large; without one the drawn page with "This is a drawing, not their screen"
2. Right panel: person, role and company, pill, sent, page, plan
3. The talk so far
4. "Your answer", "Send answer", "Mark as solved"

**Phone:** Message, picture (press to enlarge), talk, answer at the bottom.

**Shared components:** `CustomSuspense`, `ShowIf`, `BaseButton`, `BaseImage`, `SmoothResizeWrapper`

**API that exists**

| Call | Fields | Used for |
|---|---|---|
| `GET /platform/companies` | `search`, `name`, `plan.name`, `trialEndsAt` | plan of the company |

**API that is missing** (details in [missing-apis.md](../../../../docs/planning/missing-apis.md))

- API-19-4 Problem reports of all companies: report, answers, state

**States**

- Loading: Subject from the list, the rest as skeletons
- Empty: Not used
- Error: 404: "This report does not exist"; a typed answer stays
- No permission: Everybody else: "This page is for the StockFlow team"

**Patterns:** UI-05 Status pill, UI-06 Buttons, UI-14 List beside detail, UI-15 Facts, UI-18 Person or company, UI-21 Empty, loading, error, not allowed, UI-27 Motion

**Icons (lucide-react):** `Send`, `Check`, `Image`, `ChevronLeft`

**Added by plan**

- The list of answers, because a person can reply (PRD, Help and support)
