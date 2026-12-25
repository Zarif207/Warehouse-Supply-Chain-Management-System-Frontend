# PA-08 — System health and trial length
**Group:** 06-platform-admin · **Role:** Platform Admin · **Flow:** F1, step 3; F19, objective
**Existing route:** new, no page exists yet

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Know whether StockFlow works, and set how long new companies can try it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/health/live` | “Program works”: 200 with `status: ok`. |
| GET | `/health/ready` | “Database works”: 200 with `status: ok`, or 503 when the database does not answer. |

⚠ API and database health are backed. Reading or changing the trial length has no endpoint.

## On this screen
- Check again calls both checks
- Trial length ⚠ no endpoint reads or changes it
- Email and File storage ⚠ no endpoint checks them
- Company → PA-03

## States
- **Empty:** Not used.
- **Loading:** “Checking…” with a grey dot.
- **Error:** 503: “The database does not answer” in red, with Check again. No answer at all: “StockFlow does not answer”.
- **Permission denied:** Everybody else gets “This page is for the StockFlow team.”
- **Role difference:** Platform Admin only. The two checks themselves need no login.

## The four variations
1. **Two parts** — The check at the left, the trial length at the right.
2. **One clear answer** — It works, in large letters. The settings follow below.
3. **Drawing of the system** — How the parts are connected, and which ones are not checked yet.
4. **Trial first** — The trial length as a slider, with what it means for a company that joins today.

## Open questions
- Trial length. **Taken:** ⚠ no endpoint. The setup script writes 30 days into the settings (F1).
- Email and File storage. **Taken:** ⚠ not part of the two checks. The test data of the frontend calls Email slow, but nothing can tell us that. Drawn as “Not checked” (variations 1 and 3), left out in 2 and 4.
- Is a new trial length for running trials too? **Taken:** the flow does not say. Drawn: only for new companies.
- A history of the checks. **Taken:** ⚠ no endpoint. Not drawn.
