# CO-09 — Choose a workspace
**Group:** 01-company · **Role:** Member of several companies · **Flow:** F2, step 5
**Existing route:** new, no page exists yet

![The four variations](sheet.png)

Variations 1 to 3 are a page before the app opens, so they have no app shell. Variation 4 is drawn inside shell variation 1, as its workspace switcher.

## Purpose
Choose which company to work in when one login belongs to more than one.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/me` | `memberships[]` with `company.name`, `company.status`, `role` and `warehouses`; `supplierCompanies[]` for supplier access; `activeCompanyId` marks the last one. |
| POST | `/api/v1/me/switch-company` | Sends `companyId`. Returns the same shape as `/me`, and the app opens in that company. |
| POST | `/api/v1/auth/sign-out` | Log out. |

## On this screen
- Company name, role and warehouses for each membership
- Last used, from `activeCompanyId`
- A paused company (`SUSPENDED`) that can be seen but not opened
- Start your own company → CO-06
- Companies the person supplies open the supplier portal instead

## States
- **Empty:** No company: the person goes to CO-06 and never sees this page.
- **Loading:** Rows as grey shapes. After choosing, the row shows progress.
- **Error:** 403 on switching: “You no longer work for this company”, and the list is loaded again.
- **Permission denied:** A paused company cannot be opened.
- **Role difference:** Supplier links and memberships can appear together. They need separate headings when both exist.

## The four variations
1. **Short list** — One card with a row for each company. The last one used is marked, and a paused company explains itself.
2. **Greeting and big rows** — The dark side greets the person; the companies are large rows with role and warehouse, and Continue on the last one used.
3. **Tiles with initials** — Each company is a colour tile, recognisable from a distance. Starting a new company is a tile too.
4. **A menu, not a page** — No separate page: the last company opens at once and the switcher in the sidebar lists the others, with search.

## Open questions
- Meghna Distributors and Surma Trading come from `mock-data`. The worked example has only one company. **Taken:** used them, because this screen needs more than one.
- Should a person with two companies always see this page after login, or go straight to the last one? **Taken:** drew both: variations 1 to 3 ask, variation 4 does not.
