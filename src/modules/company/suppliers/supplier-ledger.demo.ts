import type { TSupplier, TSupplierLedger, TSupplierPayment } from "./suppliers.types";

// DEMO DATA: no backend contract exists for supplier deliveries, debit notes and payments yet.
// Replace with a module service and hook (see .ai/rules/api.md). Never use it in production.
const ledgers: Record<string, Omit<TSupplierLedger, "payments">> = {
  "s-001": {
    deliveryDays: 3,
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-221",
        date: "2026-12-14",
        good: 220,
        damaged: 6,
        missing: 0,
      },
      {
        id: "d-2",
        receiptNumber: "GRN-214",
        date: "2026-12-02",
        good: 180,
        damaged: 0,
        missing: 4,
      },
    ],
    debitNotes: [
      {
        id: "n-1",
        number: "DN-016",
        text: "6 trays of yogurt from GRN-221 found damaged after receiving",
        amount: 1800,
        seenBySupplier: false,
      },
    ],
  },
  "s-003": {
    deliveryDays: 2,
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-218",
        date: "2026-12-10",
        good: 600,
        damaged: 0,
        missing: 0,
      },
    ],
    debitNotes: [],
  },
  "s-004": {
    deliveryDays: 10,
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-209",
        date: "2026-11-21",
        good: 90,
        damaged: 10,
        missing: 0,
      },
    ],
    debitNotes: [
      {
        id: "n-1",
        number: "DN-012",
        text: "10 hex bolt boxes from GRN-209 were bent",
        amount: 3200,
        seenBySupplier: true,
      },
    ],
  },
  "s-006": {
    deliveryDays: 5,
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-220",
        date: "2026-12-12",
        good: 500,
        damaged: 0,
        missing: 0,
      },
      {
        id: "d-2",
        receiptNumber: "GRN-211",
        date: "2026-11-26",
        good: 300,
        damaged: 20,
        missing: 0,
      },
    ],
    debitNotes: [],
  },
  "s-007": {
    deliveryDays: 7,
    deliveries: [
      {
        id: "d-1",
        receiptNumber: "GRN-219",
        date: "2026-12-11",
        good: 400,
        damaged: 0,
        missing: 0,
      },
      {
        id: "d-2",
        receiptNumber: "GRN-212",
        date: "2026-11-28",
        good: 380,
        damaged: 12,
        missing: 8,
      },
      {
        id: "d-3",
        receiptNumber: "GRN-205",
        date: "2026-11-14",
        good: 200,
        damaged: 0,
        missing: 0,
      },
    ],
    debitNotes: [
      {
        id: "n-1",
        number: "DN-014",
        text: "5 bags of Atta 2kg from GRN-212 found damaged after receiving",
        amount: 4250,
        seenBySupplier: true,
      },
    ],
  },
};

const noEntries = { deliveryDays: 7, deliveries: [], debitNotes: [] };
const methods = ["Bank transfer", "Cash"] as const;

// Demo only: what was paid is split into up to two earlier payments.
function makePayments(supplier: TSupplier): TSupplierPayment[] {
  if (supplier.paid === 0) return [];
  const first = Math.round(supplier.paid * 0.6);
  return [
    {
      id: "p-2",
      date: "2026-12-05",
      amount: supplier.paid - first,
      method: methods[1],
      note: "",
      recordedBy: "Nusrat A.",
    },
    {
      id: "p-1",
      date: "2026-11-18",
      amount: first,
      method: methods[0],
      note: "Part payment",
      recordedBy: "Arif K.",
    },
  ];
}

export function getSupplierLedger(supplier: TSupplier): TSupplierLedger {
  return { ...(ledgers[supplier.id] ?? noEntries), payments: makePayments(supplier) };
}
