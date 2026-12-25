# WM-23 — Reorder planner
**Group:** 02-warehouse-manager · **Role:** Owner, Manager · **Flow:** F18, alternative: low stock; 2.20 (P2)
**Existing route:** src/app/(company)/workspace/[companySlug]/reorder-planner

![The four variations](sheet.png)

Drawn inside shell variation 1 (`_shell/00-app-shell`). Only this screen’s own content varies.

## Purpose
Order in time, and not too much.

## Endpoints
| Method | Path | Feeds |
|---|---|---|
| GET | `/api/v1/products` | `stock=low` gives the products at or below their reorder level, with free pieces and carton size. |
| POST | `/api/v1/purchase-orders` | One draft per supplier, with amounts in whole cartons. |

⚠ Low stock is backed by products?stock=low. Sales speed and suggested quantity have no endpoint.

## On this screen
- Make 2 purchase orders → two drafts, WM-09
- An amount changes in cartons
- Above the limit → the owner approves, WM-11

## States
- **Empty:** “Nothing to order. Everything lasts more than 14 days.”
- **Loading:** Products first, then the numbers.
- **Error:** Message and Try again.
- **Permission denied:** Staff do not have this page.
- **Role difference:** A manager plans for their warehouse.

## The four variations
1. **Table and a fixed bar** — All products with speed, stock and days left. Two are ticked with an amount, and the bar makes both orders.
2. **By supplier** — One card for each supplier to order from today. The rest is a quiet list below.
3. **Days left as bars** — The bar is how long it lasts, the marker is when a delivery could be here. A bar that ends too close to the marker is pink.
4. **One question at a time** — A chart shows what happens with and after the order. Change the amount, then make it or skip.

## Open questions
- ⚠ no endpoint for sales per day, days left and the suggested amount (P2). **Taken:** numbers come from the demo records. Until then the page can only list low stock.
- How is the amount found? **Taken:** sales a day × 30 days + delivery days, minus free and coming, rounded up to cartons. To confirm.
- A new product has no sales yet. **Taken:** it says “Not enough sales yet” and suggests nothing.
