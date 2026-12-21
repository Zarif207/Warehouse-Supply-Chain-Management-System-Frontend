## 1. Transfers

- [x] 1.1 Rewrite `transfers.types.ts` from `transfers.json`, `transfers.detail.json`, `transfers.suggestions.json`
- [x] 1.2 Service + hooks for list, suggestions, create, send, receive (the list rows already carry the items, so there is no detail read)
- [x] 1.3 Receive form records good and damaged per item and shows missing as the rest (the backend body has no shelf or missing field); walk TR-21 with mocks on
- [x] 1.4 Remove the `vehicle` field and read `isSuggested` from `source === "SUGGESTION"`
- [x] 1.5 Remove `transfers.demo.ts`

## 2. Stock counts

- [x] 2.1 Types from `stock-counts.json`, `stock-counts.detail.json`, `stock-counts.detail-staff.json`
- [x] 2.2 Service + hooks for list, detail, create, save lines, submit
- [x] 2.3 Staff view hides expected quantity; manager view shows differences

## 3. Data-mapping fixes

- [x] 3.1 Count scope picker allows one shelf, rack, zone or warehouse (F14)
- [x] 3.2 Rename line reject to "Ask for recount" (F14)

## 4. Checks

- [x] 4.1 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
