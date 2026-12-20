## 1. Transfers

- [ ] 1.1 Rewrite `transfers.types.ts` from `transfers.json`, `transfers.detail.json`, `transfers.suggestions.json`
- [ ] 1.2 Service + hooks for list, detail, suggestions, create, send, receive
- [ ] 1.3 Receive form records good, damaged and missing per item; walk TR-21 with mocks on
- [ ] 1.4 Remove the `vehicle` field and read `isSuggested` from `source === "SUGGESTION"`
- [ ] 1.5 Remove `transfers.demo.ts`

## 2. Stock counts

- [ ] 2.1 Types from `stock-counts.json`, `stock-counts.detail.json`, `stock-counts.detail-staff.json`
- [ ] 2.2 Service + hooks for list, detail, create, save lines, submit
- [ ] 2.3 Staff view hides expected quantity; manager view shows differences

## 3. Data-mapping fixes

- [ ] 3.1 Count scope picker allows one shelf, rack, zone or warehouse (F14)
- [ ] 3.2 Rename line reject to "Ask for recount" (F14)

## 4. Checks

- [ ] 4.1 Record contracts in `.ai/memory/backend-sync.md`; run `npm run lint` and `npm run build`
