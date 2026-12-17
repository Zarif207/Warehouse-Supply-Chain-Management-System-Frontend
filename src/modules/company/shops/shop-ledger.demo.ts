import type { TShopLedger } from "./shops.types";

// DEMO DATA: no backend contract exists for shop bills and payments yet. Replace with a module
// service and hook (see .ai/rules/api.md). Never use it in production.
// Every ledger adds up to the due of the shop in shops.demo.ts.
export const demoShopLedgers: Record<string, TShopLedger> = {
  "c-001": {
    bills: [
      { id: "b-1", orderNumber: "SO-5514", date: "2026-12-16", bill: 3000, paid: 1740 },
      { id: "b-2", orderNumber: "SO-5496", date: "2026-11-28", bill: 4200, paid: 4200 },
    ],
    entries: [
      {
        id: "e-1",
        date: "2026-12-16",
        text: "৳1,740 · cash · to Habib",
        amountLabel: "Handed in",
        kind: "payment",
        state: "handed_in",
      },
      {
        id: "e-2",
        date: "2026-11-30",
        text: "৳4,200 · bKash · to Karim",
        amountLabel: "Received",
        kind: "payment",
        state: "received",
      },
    ],
  },
  "c-002": {
    bills: [
      { id: "b-1", orderNumber: "SO-5516", date: "2026-12-16", bill: 6700, paid: 0 },
      { id: "b-2", orderNumber: "SO-5490", date: "2026-11-20", bill: 64800, paid: 7000 },
    ],
    entries: [
      {
        id: "e-1",
        date: "2026-12-02",
        text: "৳7,000 · bank transfer · to Nusrat",
        amountLabel: "Received",
        kind: "payment",
        state: "received",
      },
    ],
  },
  "c-003": {
    bills: [
      { id: "b-1", orderNumber: "SO-5521", date: "2026-12-16", bill: 23400, paid: 0 },
      { id: "b-2", orderNumber: "SO-5470", date: "2026-11-14", bill: 194600, paid: 3000 },
    ],
    entries: [
      {
        id: "e-1",
        date: "2026-11-20",
        text: "৳3,000 · cash · to Habib",
        amountLabel: "Handed in",
        kind: "payment",
        state: "handed_in",
      },
    ],
  },
  "c-004": {
    bills: [{ id: "b-1", orderNumber: "SO-5510", date: "2026-12-14", bill: 1440, paid: 1440 }],
    entries: [
      {
        id: "e-1",
        date: "2026-12-14",
        text: "RET-034 · 10 pieces returned at delivery",
        amountLabel: "−৳160 off the bill",
        kind: "return",
      },
      {
        id: "e-2",
        date: "2026-12-12",
        text: "৳2,400 · bKash · advance for the next order",
        amountLabel: "Received",
        kind: "payment",
        state: "received",
      },
    ],
  },
  "c-005": {
    bills: [{ id: "b-1", orderNumber: "SO-5485", date: "2026-12-01", bill: 18000, paid: 6000 }],
    entries: [
      {
        id: "e-1",
        date: "2026-12-10",
        text: "৳6,000 · Nagad · to Rumana",
        amountLabel: "With the collector",
        kind: "payment",
        state: "with_collector",
      },
    ],
  },
  "c-006": {
    bills: [{ id: "b-1", orderNumber: "SO-5450", date: "2026-11-10", bill: 118000, paid: 0 }],
    entries: [],
  },
  "c-008": {
    bills: [{ id: "b-1", orderNumber: "SO-5499", date: "2026-11-25", bill: 31000, paid: 0 }],
    entries: [],
  },
};

export function getDemoShopLedger(shopId: string) {
  return demoShopLedgers[shopId];
}
