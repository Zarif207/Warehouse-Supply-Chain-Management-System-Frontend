import type { TPutawayTask } from "./putaway.types";

// DEMO DATA: no backend contract exists for putaway yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production. Receipts match the receiving demo data.
export const putawayToday = "2026-12-19";

// Goods that are already expired can only go to quarantine (PRD).
export const quarantineBin = "Q-01";

export const demoPutawayTasks: TPutawayTask[] = [
  {
    id: "pt-1",
    receiptNumber: "GRN-231",
    poNumber: "PO-1043",
    warehouseName: "Chattogram Warehouse",
    productName: "Drinking water 1 L",
    sku: "8901234500059",
    quantity: 200,
    batch: "DW-2611",
    expiry: "2027-06-30",
    shelves: ["C-1-04", "C-1-05", "C-2-01"],
  },
  {
    id: "pt-2",
    receiptNumber: "GRN-231",
    poNumber: "PO-1043",
    warehouseName: "Chattogram Warehouse",
    productName: "Mango juice 250 ml",
    sku: "8901234500042",
    quantity: 1160,
    batch: "MJ-2610",
    expiry: "2027-03-15",
    shelves: ["C-2-02", "C-2-03"],
  },
  {
    id: "pt-3",
    receiptNumber: "GRN-229",
    poNumber: "PO-1039",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Basmati rice 5 kg",
    sku: "8901234500073",
    quantity: 150,
    batch: "BR-2609",
    expiry: "2027-09-01",
    shelves: ["A-3-12", "A-3-13", "A-4-01"],
  },
  {
    id: "pt-4",
    receiptNumber: "GRN-229",
    poNumber: "PO-1039",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Cream biscuits 100 g",
    sku: "8901234500028",
    quantity: 90,
    batch: "CB-2512",
    expiry: "2026-12-10",
    shelves: ["A-5-01", "A-5-02"],
  },
  {
    id: "pt-5",
    receiptNumber: "GRN-227",
    poNumber: "PO-1041",
    warehouseName: "Dhaka Main Warehouse",
    productName: "Hex bolts M8 (box of 50)",
    sku: "8901234500196",
    quantity: 60,
    batch: "",
    expiry: "",
    shelves: ["B-1-03", "B-1-04"],
  },
];
