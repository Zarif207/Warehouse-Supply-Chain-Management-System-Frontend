## 1. Sales orders

- [x] 1.1 Rewrite `sales-orders.types.ts` from `sales-orders.json` and `sales-orders.detail*.json`
- [x] 1.2 Service + hooks for list, detail, product lookup, create, confirm, reduce, cancel
- [x] 1.3 Credit limit confirm flow handles `CREDIT_LIMIT_REASON_REQUIRED`; short order (SO-5540) shows the blocked batch (the backend sends only `quantityShort`, so the screen shows "Only N available"; the batch is not named)
- [x] 1.4 Update list, detail and create screens; remove `sales-orders.demo.ts`

## 2. Picking and packing

- [x] 2.1 Types from `pick-lists.json` and `sales-orders.packing.json`
- [x] 2.2 Service + hooks for start picking, pick line, missing line, packing view, pack
- [x] 2.3 Remove `picking.demo.ts`

## 3. Dispatch

- [x] 3.1 Types from `deliveries.json`; drop the stored plain delivery code field
- [x] 3.2 Service + hooks for dispatch, complete (Idempotency-Key), fail, retry, return, override
- [x] 3.3 Wrong code shows `codeTriesLeft`; `CODE_LOCKED` disables the form; remove `dispatch.demo.ts`
- [x] 3.4 "Show code again" calls `POST /deliveries/{id}/reissue-code`, shows the returned code once in a dialog, never caches it, and warns that the old code stops working

## 4. Invoices and payments

- [x] 4.1 Types from `invoices.json`, `invoices.detail.json`, `sales-orders.invoices.json`
- [x] 4.2 Invoice list (proposed endpoint), detail with revisions (no PDF link in the contract yet: the page prints from the browser)
- [x] 4.3 Shop payments ledger (one read in the mock; no cursor yet), collections, record payment (Idempotency-Key), hand-in, reverse
- [x] 4.4 Remove `invoices.demo.ts`, `payments.demo.ts` and `shop-ledger.demo.ts`

## 5. Returns

- [x] 5.1 Types from `returns.json`, `returns.detail.json`, `quarantine.json`
- [x] 5.2 Record return and quarantine decision forms; remove `returns.demo.ts`

## 6. Data-mapping fixes

- [x] 6.1 Credit override reason field on confirm (F1)
- [x] 6.2 Discount and manager price override in the order form (F2)
- [x] 6.3 Four payment states including derived Overdue (F3)
- [x] 6.4 Itemised returns with reason enum in the delivery card (F4)
- [x] 6.5 Payment method selector at delivery (F5)
- [x] 6.6 Lock "Ships from" for sales reps (F10)
- [x] 6.7 Remove the due/balance selector from returns (F12)
- [x] 6.8 Use PRD status labels everywhere (F17)
- [x] 6.9 Remove `delivery_failed` from the order status map; show a failed attempt from the delivery (`FAILED`, `failureReason`, `failureOutcome`) until Q20 is answered
- [x] 6.10 Replace delivery status `quarantine` with `FAILED` + `RETURNED_TO_QUARANTINE`; read the order status from `orderStatus`
- [x] 6.11 Shop payment states follow `collection_status` (`WITH_COLLECTOR`, `HANDED_IN`); remove `received`
- [x] 6.12 Remove the packing box type selector (DM-50)

## 7. Checks

- [x] 7.1 Walk SO-5531 (delivery, return, two invoice versions, two payments) with mocks on
- [x] 7.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
