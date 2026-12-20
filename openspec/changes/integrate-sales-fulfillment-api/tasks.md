## 1. Sales orders

- [ ] 1.1 Rewrite `sales-orders.types.ts` from `sales-orders.json` and `sales-orders.detail*.json`
- [ ] 1.2 Service + hooks for list, detail, product lookup, create, confirm, reduce, cancel
- [ ] 1.3 Credit limit confirm flow handles `CREDIT_LIMIT_REASON_REQUIRED`; short order (SO-5540) shows the blocked batch
- [ ] 1.4 Update list, detail and create screens; remove `sales-orders.demo.ts`

## 2. Picking and packing

- [ ] 2.1 Types from `pick-lists.json` and `sales-orders.packing.json`
- [ ] 2.2 Service + hooks for start picking, pick line, missing line, packing view, pack
- [ ] 2.3 Remove `picking.demo.ts`

## 3. Dispatch

- [ ] 3.1 Types from `deliveries.json`; drop the stored plain delivery code field
- [ ] 3.2 Service + hooks for dispatch, complete (Idempotency-Key), fail, retry, return, override
- [ ] 3.3 Wrong code shows `codeTriesLeft`; `CODE_LOCKED` disables the form; remove `dispatch.demo.ts`
- [ ] 3.4 "Show code again" calls `POST /deliveries/{id}/reissue-code`, shows the returned code once in a dialog, never caches it, and warns that the old code stops working

## 4. Invoices and payments

- [ ] 4.1 Types from `invoices.json`, `invoices.detail.json`, `sales-orders.invoices.json`
- [ ] 4.2 Invoice list (proposed endpoint), detail with revisions and PDF link
- [ ] 4.3 Shop payments ledger (cursor), collections, record payment (Idempotency-Key), hand-in, reverse
- [ ] 4.4 Remove `invoices.demo.ts`, `payments.demo.ts` and `shop-ledger.demo.ts`

## 5. Returns

- [ ] 5.1 Types from `returns.json`, `returns.detail.json`, `quarantine.json`
- [ ] 5.2 Record return and quarantine decision forms; remove `returns.demo.ts`

## 6. Data-mapping fixes

- [ ] 6.1 Credit override reason field on confirm (F1)
- [ ] 6.2 Discount and manager price override in the order form (F2)
- [ ] 6.3 Four payment states including derived Overdue (F3)
- [ ] 6.4 Itemised returns with reason enum in the delivery card (F4)
- [ ] 6.5 Payment method selector at delivery (F5)
- [ ] 6.6 Lock "Ships from" for sales reps (F10)
- [ ] 6.7 Remove the due/balance selector from returns (F12)
- [ ] 6.8 Use PRD status labels everywhere (F17)
- [ ] 6.9 Remove `delivery_failed` from the order status map; show a failed attempt from the delivery (`FAILED`, `failureReason`, `failureOutcome`) until Q20 is answered
- [ ] 6.10 Replace delivery status `quarantine` with `FAILED` + `RETURNED_TO_QUARANTINE`; read the order status from `orderStatus`
- [ ] 6.11 Shop payment states follow `collection_status` (`WITH_COLLECTOR`, `HANDED_IN`); remove `received`
- [ ] 6.12 Remove the packing box type selector (DM-50)

## 7. Checks

- [ ] 7.1 Walk SO-5531 (delivery, return, two invoice versions, two payments) with mocks on
- [ ] 7.2 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
