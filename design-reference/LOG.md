# Design log: what the owner picked and corrected, and where each screen stands

Read this with `blueprint.md` before drawing or building. Update it on every pick and every correction.

## Build strictly
1. The picked picture is the target: same layout, order, words and sizes at 1440px.
2. A later correction beats the picture. `blueprint.md` holds the rule as it is now.
3. Do not improve, simplify or add. If something cannot match (the data does not exist, or the picture does not
   show that state), keep the closest and write it in `flow/REPORT.md` with the reason. Never invent data.
4. A screen with no pick in this log takes the default in `GOAL.md` ("Screens with no picture"). No new
   variation sheets and no waiting for a pick.

## Picks
| Screen | Picked | Picture |
|---|---|---|
| Logo | 4, containers are the load, name beside the truck | `reference/app-logo-painted-truck-4.png` |
| 1.1 Sidebar | 06 "Dark tree", in white | `assets/dashboard-now.png` |
| 2.x, 3.1, 18.1 signed-out screens | Login "truck pulls up to the form", Google button kept, same on all | `reference/app-login-truck-1.png` |
| 17.1 Owner dashboard | "The street" | `reference/company-dashboard-scene-1.png` |
| 11.1 Arrivals | A, list of trucks beside one delivery | `reference/flow-arrivals-1.png`, `-2.png` |
| 11.2 Count a delivery | 03, thinner line under packs, both buttons right; approved as built | `assets/receive-delivery.png` (not its black line and ring) |
| 11.3 Quality check | A, boxes of ten | `reference/flow-quality-1.png` |
| 11.4 Goods receipt | 02, one card per product | `reference/receive-saved-2.png` |
| 11.5 Waiting for a shelf | A, plus the camera-first scan panel from B | `reference/flow-waiting-shelf-1.png`, `-4.png` |
| 11.6 Put goods on a shelf | A, narrow panel, rack in the banner | `reference/flow-put-shelf-1.png`, `-2.png` |
| 18.5 Supplier: what arrived | A, tabs for deliveries, one card per product | `reference/flow-supplier-arrived-1.png` |
| 10.1 Purchase orders list | B, one road, with B's list view | `reference/po-list-3.png`, `-4.png` |
| 10.2 New purchase order | A, plus B's start state (choose a supplier first) | `reference/po-new-1.png`, `-2.png`, `-4.png` |
| 18.3 Supplier: purchase orders | A, every order on its own road, with its empty state | `reference/portal-orders-1.png`, `-2.png` |
| 10.3 Send a draft for approval | A, "Ready to send?" on the right and a short question window | `reference/po-send-1.png`, `-3.png`, `-5.png`, `-7.png` |
| 18.2 Supplier: home | B, your days with the company (A was ticked first) | `reference/portal-home-3.png`, `-4.png` |
| 18.4 Supplier: accept or decline | B, wide windows | `reference/portal-answer-11.png` to `-20.png` |
| 10.4 Approve or send back | A page with two buttons; windows for both; buttons on the list too | `reference/po-approve-1.png` to `-7.png` |
| 10.6 Follow and close | A page; close window joined from A and B | `reference/po-follow-1.png`, `-17.png` |
| 10.5 Record the supplier's answer | A page; drawer with one top and fixed choices | `reference/po-answer-1.png`, `-7`, `-9`, `-11`, `-12` |
| 13.1 Sales orders list | B, a street of shops | `reference/so-list-2.png` |
| 13.2 New sales order | Start from B (press the shop), filled order from A | `reference/so-new-6.png`, `-3`, `-8`, `-4` |
| 13.3 Waiting sales order | A, the order page shape | `reference/so-confirm-1.png` |
| 13.4 Confirm and cancel windows | Question and cancel reason from B; results and stock short from A | `reference/so-confirm-14.png`, `-13`, `-3`, `-4`, `-15`, `-6` |
| 13.5 Delivered order | A, money first | `reference/so-delivered-1.png`, `-2`, `-3`, `-4` |
| 15.7 Send the goods out | A, the money first | `reference/send-out-1.png`, `-3`, `-4`, `-5` |
| 15.5 Assign a delivery | A window; result page with the van from B | `reference/dispatch-2.png`, `-3`, `-8` |
| 15.8 Complete a delivery | B, on the invoice (money only until API-15-4) | `reference/complete-delivery-14.png`, `-10`, `-11`, `-13` |
| 15.1 Scan | A, camera beside the card (B's camera-off words: joined frame waits for a yes) | `reference/scan-1.png`, `-3`, `-5`, `-7` |
| 15.2 Orders to pick | B, one walk beside the orders | `reference/pick-list-2.png` |
| 15.3 Pick an order | Joined: B's walk, A's rack, buttons right; B's finished page | `reference/pick-walk-9.png`, `-10`, `-11`, `-8` |
| 9.1 Shops and dues | A, money banner and a card for each shop | `reference/shops-list-1.png`, `-3` |
| 9.2 New shop | A, one drawer with every field | `reference/shop-new-1.png`, `-2` |
| 9.3 Shop detail | B, days left to pay | `reference/shop-detail-2.png`, `-4` |
| 9.4 Credit limit and days | Joined: B's pink top and boxes, A's calendar | `reference/credit-terms-5.png`, `-3` |
| 18.6 Supplier: money owed | B, one card for each order | `reference/portal-money-2.png` |
| 14.1 Invoices | B, money to collect, then the list by day | `reference/invoices-3.png`, `-4` |
| 14.2 Invoice | B, the paper is the page; the approved payment window | `reference/invoice-5.png`, `-6`, `-7` |
| 14.3 Record a payment | A, the approved window; the joined result | `reference/payment-2.png`, `-6` |
| 14.4 Shop ledger | A, order by order | `reference/shop-ledger-1.png` to `-5.png` |
| 15.4 Pack an order | A, a square for every piece (joined result window waits for a yes) | `reference/pack-1.png` to `-4.png` |
| 15.6 Dispatch | Joined: one page, Map / By person switch | `reference/dispatch-9.png`, `-10` |
| 15.9 Failed delivery | B, window with drawn reasons | `reference/failed-delivery-8.png` to `-14.png` |
| 12.1 Inventory | A page; B's side drawer for narrow screens | `reference/inventory-1.png`, `-4` |
| 12.2 One product's stock | B, a lane per batch | `reference/product-stock-3.png`, `-4` |
| 12.3 Stock movements | A, from and to (Claude's default) | `reference/movements-1.png`, `-2` |
| 12.4 Batches | A, list beside the batch (Claude's default) | `reference/batches-1.png`, `-2` |
| 12.5 Batch and recall | B, the road the batch took | `reference/batch-detail-7.png` to `-12.png` |
| 12.6 Reorder planner | A, days left as bars (Claude's default) | `reference/reorder-1.png` to `-3.png` |
| 16.1 Transfers | A; B's new transfer window | `reference/transfers-1.png`, `-2`, `-4` |
| 16.2 Stock counts | A; B's start count window | `reference/stock-counts-1.png`, `-2`, `-4` |
| 16.3 Returns | B, quarantine shelf; a Decide window | `reference/returns-3.png`, `-4`, `-2` |

## Corrections, in the order given
| The owner said | Rule now |
|---|---|
| Section titles bolder; later: not so much boldness | Titles 600, never 800, Roboto |
| Black text on the pink banner has no contrast | Banner text must read clearly |
| No blobs; realistic visuals and polished UIs on every screen | Drawn pictures of the real thing |
| Nothing directly on gray | Everything inside a white card |
| Sidebar looks detached; width must not stretch forever | Sidebar and page in one centred frame, 1920px at most; white sidebar |
| Full logo with the truck, contrast adjusted, top left | Always the full truck logo |
| Remove the rule lists; never an em dash | Example text inside fields |
| Both buttons on the right | Footer buttons together on the right |
| Thinner line under the packs | No dark or bold line anywhere |
| "I said show me first" | Picture, then wait for a yes |
| "Always remember this cleanness" | Blueprint, "Order and balance" |
| Too much border; lower its opacity | Soft edges only |
| "Deliveries" is a title: not on gray; one white parent card, items apart with a little shadow; never a black bold border | A group is one white card |
| Not everything becomes a shadow; inputs stay as they are; Cancel and Print keep their light border; shadow barely visible | Shadow on cards only (`shadow-card`) |
| Two versions per screen with connections, in parallel, sent as ready, one flow at a time | Blueprint, "How the owner works" |
| A window or drawer keeps its top and choices in place when the choice changes; a record page keeps one layout through every status | Blueprint, "Approve, send back, accept, decline" |
| Save the instructions on every lock so it is never repeated | This log, `sections/`, `flow/` |
| Approve and send back always open a window: confirm for approve, reason for send back; from the list too; multi-page modal | Blueprint, "Approve, send back, accept, decline" |
| No vertical scroll box inside a window; the right side already scrolls | Same place |
| "Choose the recommended one, the default one, and move on. I don't have to create UI variations anymore" (27 Dec) | No more variation sheets or waiting for picks. An undrawn screen takes the default in `GOAL.md` |
| "For each screen you will create 2 variations, and you'll go to the next and next" (27 Dec, platform owner screens) | Two versions per screen, sent one by one without waiting; picks arrive in between; `flow/platform-owner.md` keeps count; show all locked screens at the end |

## Screens: 99 planned
Numbers are from `docs/planning/spec-planning/index.md`.

| Group | All | Done | Blocked |
|---|---|---|---|
| Sign in and start: 2.1-2.5, 2.7, 3.1, 18.1 | 8 | 8 |  |
| Sidebar 1.1, owner dashboard 17.1 | 2 | 2 |  |
| Receive and put on a shelf: 11.1-11.6, 18.5 | 7 | 7 |  |
| A. Purchase order and supplier answer: 10.1-10.6, 18.2-18.4 | 9 | 9 |  |
| B. Sell and deliver: 13.1-13.5, 15.1-15.9 | 14 | 14 |  |
| C. Shops and money: 9.1-9.4, 14.1-14.4, 18.6 | 9 | 9 |  |
| D. Stock: 12.1-12.6, 16.1-16.3 | 9 | 9 |  |
| E. Warehouses, products, suppliers: 6.1-6.5, 7.1-7.3, 8.1-8.4 | 12 | 12 |  |
| F. Company and team: 2.6, 3.2-3.4, 4.1-4.4, 5.1-5.3 | 11 | 10 | 1 |
| G. Home and reports: 17.2-17.8 | 7 | 6 | 1 |
| H. Platform admin: 19.1-19.8 | 8 | 8 |  |
| Shared pieces: table 1.2, form 1.3, empty and error states 1.4 | 3 | 3 |  |
| **Total** | **99** | **97** | **2** |

Done means seen at 1440px and phone width in a local run on 27 December. Some done screens show sample
records, and saving was not exercised: `flow/REPORT.md`, "Local browser check". Blocked: 4.4 (no endpoint
changes a role) and 17.7 (no activity endpoint).

**Settled by default:** 15.1 camera-off (scan 9) and 15.4 result window (pack 9) were never answered; the
ticked frame is built (their specs say which).

**Next:** the owner's own look at the running app, then the backend gaps listed in `flow/REPORT.md`.
