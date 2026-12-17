import type { TArrival } from "./receiving.types";

// DEMO DATA: no backend contract exists for receiving yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production. The orders match the purchase order demo data.
export const demoArrivals: TArrival[] = [
  {
    id: "po-1043",
    poNumber: "PO-1043",
    supplierName: "Fresh Foods Ltd",
    warehouseName: "Chattogram Warehouse",
    tone: "at_dock",
    note: "At dock 2 · since 10:05",
    lines: [
      {
        id: "l-2",
        productName: "Drinking water 1 L",
        sku: "8901234500059",
        expected: 600,
        unitCost: 14,
        tracksBatches: true,
        shelves: ["C-1-04", "C-1-05", "C-2-01"],
      },
    ],
  },
  {
    id: "po-1044",
    poNumber: "PO-1044",
    supplierName: "Golden Grain Mill",
    warehouseName: "Dhaka Main Warehouse",
    tone: "expected",
    note: "Expected 15:00",
    lines: [
      {
        id: "l-1",
        productName: "Basmati rice 5 kg",
        sku: "8901234500073",
        expected: 150,
        unitCost: 640,
        tracksBatches: true,
        shelves: ["A-3-12", "A-3-13", "A-4-01"],
      },
      {
        id: "l-2",
        productName: "Tea leaves 500 g",
        sku: "8901234500110",
        expected: 80,
        unitCost: 190,
        tracksBatches: true,
        shelves: ["A-3-14", "A-4-02"],
      },
      {
        id: "l-3",
        productName: "Cream biscuits 100 g",
        sku: "8901234500028",
        expected: 600,
        unitCost: 12,
        tracksBatches: true,
        shelves: ["A-5-01", "A-5-02"],
      },
    ],
  },
  {
    id: "po-1041",
    poNumber: "PO-1041",
    supplierName: "Steel & Fix Hardware",
    warehouseName: "Dhaka Main Warehouse",
    tone: "late",
    note: "2 days late",
    lines: [
      {
        id: "l-1",
        productName: "Hex bolts M8 x 40 mm",
        sku: "SF-1003",
        expected: 300,
        unitCost: 95,
        tracksBatches: false,
        shelves: ["H-1-01", "H-1-02"],
      },
      {
        id: "l-2",
        productName: "LED bulb 9 W",
        sku: "8901234500066",
        expected: 200,
        unitCost: 85,
        tracksBatches: false,
        shelves: ["H-2-01", "H-2-02"],
      },
    ],
  },
];
