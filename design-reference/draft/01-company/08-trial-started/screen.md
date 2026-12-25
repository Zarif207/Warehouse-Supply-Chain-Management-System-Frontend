# CO-08 — Trial started and setup checklist
**Group:** 01-company · **Role:** Owner · **Flow:** F3, outcome
**Existing route:** src/app/(setup)/workspace/[companySlug]/onboarding

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Show that the company and trial exist, and lead the owner to the first real order.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/me` | `name` of the person and the active company. |
| GET | `/api/v1/dashboard` | All zeros on the first day. Used by variation 4. |
| GET | `/api/v1/warehouses` | Step 1 is done when `meta.total` is above 0. Also gives `shelvesTotal`. |
| GET | `/api/v1/members` | Step 2 is done when there is more than the owner. |
| GET | `/api/v1/suppliers` | Step 3 is done when `meta.total` is above 0. |
| GET | `/api/v1/products` | Step 4 is done when `meta.total` is above 0. |

## On this screen
- Five steps: warehouse, team, supplier, products, shop. Each is ticked from a count, not from a saved flag
- Trial end date and days left ⚠ no endpoint after creation: `trialEndsAt` comes back only from `POST /companies`
- Limits of the trial (5 warehouses, 30 people) ⚠ no endpoint
- The page turns into the owner dashboard (WM-15) once all steps are done

## States
- **Empty:** This screen is the empty state of the owner dashboard.
- **Loading:** Steps show as grey rows until all counts are in, so none jumps from open to done.
- **Error:** If one count fails, that step shows without a tick and the rest keep working.
- **Permission denied:** Managers and staff never see it. They get their own first page.
- **Role difference:** Owner only.

## The four variations
1. **Five-step checklist** — One list with one pink button on the step that comes next. The worker by the shelves gives the empty product a face.
2. **The supply line lights up** — The steps are stops on the line from warehouse to shop, on the dark surface of the home page. Each finished step turns white.
3. **One step at a time** — Only the next step is large, with a reason to do it. The trial days and limits have their own column.
4. **The real dashboard, empty** — Every tile of the later dashboard is already here with a zero and one button, over a faint example order list.

## Open questions
- The trial end date is not readable after the company is made. ⚠ no endpoint. **Taken:** drawn, because an owner needs it. It needs a subscription read.
- Importing opening stock is planned (P1) and has no endpoint. **Taken:** linked in variation 2, drawn in CO-17.
