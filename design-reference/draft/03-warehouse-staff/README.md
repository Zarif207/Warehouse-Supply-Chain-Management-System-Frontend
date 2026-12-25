# 03-warehouse-staff — Warehouse staff

The delivery arrives, is counted and checked, goes on a shelf, is picked and packed for a shop, and leaves for its door.

**Flows:** F10, F11, F15, F16 (and the staff side of F18)

Open a sheet to see its four variations. `screen.md` says what the screen is for, which endpoints feed it and what differs between the four.

| # | Screen | Flow | Role | Review |
|---|---|---|---|---|
| WS-01 | [Staff home](01-staff-home/) | F18, step 1 | Staff | [sheet](01-staff-home/sheet.png) · [phone](01-staff-home/sheet-mobile.png) · [notes](01-staff-home/screen.md) |
| WS-02 | [My tasks](02-my-tasks/) | F18, step 2 | Staff | [sheet](02-my-tasks/sheet.png) · [phone](02-my-tasks/sheet-mobile.png) · [notes](02-my-tasks/screen.md) |
| WS-03 | [Arrivals](03-arrivals/) | F9, step 4 → F10, step 1 | Staff, Manager | [sheet](03-arrivals/sheet.png) · [phone](03-arrivals/sheet-mobile.png) · [notes](03-arrivals/screen.md) |
| WS-04 | [Count a delivery](04-count-delivery/) | F10, step 2 | Staff | [sheet](04-count-delivery/sheet.png) · [phone](04-count-delivery/sheet-mobile.png) · [notes](04-count-delivery/screen.md) |
| WS-05 | [Quality check: batch, expiry, damage](05-quality-check/) | F10, steps 3–4 | Staff | [sheet](05-quality-check/sheet.png) · [phone](05-quality-check/sheet-mobile.png) · [notes](05-quality-check/screen.md) |
| WS-06 | [Goods receipt](06-receipt-saved/) | F10, outcome | Staff, Manager | [sheet](06-receipt-saved/sheet.png) · [phone](06-receipt-saved/sheet-mobile.png) · [notes](06-receipt-saved/screen.md) |
| WS-07 | [Waiting for a shelf](07-putaway-queue/) | F11, step 1 | Staff | [sheet](07-putaway-queue/sheet.png) · [phone](07-putaway-queue/sheet-mobile.png) · [notes](07-putaway-queue/screen.md) |
| WS-08 | [Put goods on a shelf](08-put-on-shelf/) | F11, steps 2–3 | Staff | [sheet](08-put-on-shelf/sheet.png) · [phone](08-put-on-shelf/sheet-mobile.png) · [notes](08-put-on-shelf/screen.md) |
| WS-09 | [Scan](09-scan/) | 2.20, barcode scanning (P1, DEL-10); helps F10, F11, F15 | Staff | [sheet](09-scan/sheet.png) · [phone](09-scan/sheet-mobile.png) · [notes](09-scan/screen.md) |
| WS-10 | [Orders to pick](10-pick-lists/) | F15, step 1 | Staff | [sheet](10-pick-lists/sheet.png) · [phone](10-pick-lists/sheet-mobile.png) · [notes](10-pick-lists/screen.md) |
| WS-11 | [Pick an order](11-pick-order/) | F15, steps 2–3 | Staff | [sheet](11-pick-order/sheet.png) · [phone](11-pick-order/sheet-mobile.png) · [notes](11-pick-order/screen.md) |
| WS-12 | [Pack an order](12-pack-order/) | F15, steps 4–5 | Staff | [sheet](12-pack-order/sheet.png) · [phone](12-pack-order/sheet-mobile.png) · [notes](12-pack-order/screen.md) |
| WS-13 | [Assign a delivery](13-assign-delivery/) | F16, step 1 | Owner, Manager | [sheet](13-assign-delivery/sheet.png) · [notes](13-assign-delivery/screen.md) |
| WS-14 | [Dispatch](14-dispatch/) | F16, step 2 | Owner, Manager, Staff | [sheet](14-dispatch/sheet.png) · [phone](14-dispatch/sheet-mobile.png) · [notes](14-dispatch/screen.md) |
| WS-15 | [Send the goods out](15-send-out/) | F16, steps 2–3 | Assigned staff | [sheet](15-send-out/sheet.png) · [phone](15-send-out/sheet-mobile.png) · [notes](15-send-out/screen.md) |
| WS-16 | [Complete a delivery and take payment](16-complete-delivery/) | F16, steps 4–5 → F17 | Assigned staff | [sheet](16-complete-delivery/sheet.png) · [phone](16-complete-delivery/sheet-mobile.png) · [notes](16-complete-delivery/screen.md) |
| WS-17 | [Failed delivery and new attempt](17-failed-delivery/) | F16, alternative: the delivery fails | Assigned staff, Manager | [sheet](17-failed-delivery/sheet.png) · [phone](17-failed-delivery/sheet-mobile.png) · [notes](17-failed-delivery/screen.md) |
| WS-18 | [Stock counts and adjustments](18-stock-counts/) | 2.20, stock counts (P1, INV-8) | Staff, Manager | [sheet](18-stock-counts/sheet.png) · [phone](18-stock-counts/sheet-mobile.png) · [notes](18-stock-counts/screen.md) |
| WS-19 | [Returns and quarantine](19-returns-quarantine/) | 2.20, returns and quarantine decision (P1, INV-5) | Manager, Staff | [sheet](19-returns-quarantine/sheet.png) · [notes](19-returns-quarantine/screen.md) |

[All groups](../README.md) · [Manifest](../manifest.md) · [Open questions](../OPEN-QUESTIONS.md)
