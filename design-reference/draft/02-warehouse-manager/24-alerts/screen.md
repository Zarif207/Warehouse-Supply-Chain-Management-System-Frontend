# WM-24 — Alerts
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** 2.20, alerts (P1, DASH-6)
**Existing route:** src/app/(company)/workspace/[companySlug]/alerts

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Show what goes wrong before it costs money, and let the person act on it.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/dashboard` | `counts.lateArrivals`, `lowStock`, `batchesExpiringSoon`, `batchesExpired`: the numbers in the groups. |
| GET | `/api/v1/inventory` | `attention=true` gives the low and expiring products. |

⚠ Counts and expiring stock are backed. There is no alert list endpoint.

## On this screen
- Order → WM-10
- Remove → quarantine
- Remind → SH-13
- Call → supplier phone number
- An alert closes by itself when the reason is gone

## States
- **Empty:** “Nothing needs you. Good.”
- **Loading:** Group names show, rows are grey.
- **Error:** Each group fails alone.
- **Permission denied:** Staff see their work in My tasks, not here.
- **Role difference:** A manager sees 21 alerts for Dhaka. The owner sees all 37.

## The four variations
1. **Groups with a tab each** — All kinds on one page, each with its first rows and one button per row.
2. **Now, this week, later** — Sorted by how fast money is lost, not by kind. Similar alerts are joined into one card.
3. **Inbox** — Alerts at the left. The right explains one of them and offers three things to do.
4. **Five tiles** — One tile for each kind with its number. Low stock is larger because it can be solved here.

## Open questions
- ⚠ no endpoint for an alert list (P1, DASH-6). **Taken:** the page can be built from the dashboard counts, the inventory and the shop list until there is one.
- “Remind me tomorrow” needs a place to be stored. **Taken:** drawn in variation 3 only.
- There is no late amount in the contract, only `shopDue`. **Taken:** BDT 111,887 is added up from the 13 late sales orders in the demo data.
