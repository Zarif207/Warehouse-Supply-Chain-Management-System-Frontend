import { demoProducts, demoQuarantine } from "@/modules/company/products/products.demo";
import type { TMovement, TQuarantineRow, TStockRow } from "./inventory.types";

// DEMO DATA: no backend contract exists for inventory yet. Replace with a module service and hook
// (see .ai/rules/api.md). Never use it in production. Rows add up to each product's on hand figure
// in the product demo data, so every screen shows the same numbers.
export const inventoryToday = "2026-12-19";

export const demoWarehouseNames = ["Dhaka Main Warehouse", "Chattogram Warehouse"];

const dhaka = demoWarehouseNames[0];
const chattogram = demoWarehouseNames[1];

// Expiry of the first and second batch of a tracked product. A date in early January makes one
// product show "Expires in 17 days".
const expiries: Record<string, [string, string]> = {
  "p-001": ["2027-03-15", "2027-05-02"],
  "p-002": ["2027-01-05", "2027-02-20"],
  "p-005": ["2027-06-30", "2027-08-01"],
  "p-007": ["2027-09-01", "2027-11-12"],
  "p-010": ["2027-04-10", "2027-06-18"],
  "p-012": ["2027-07-22", "2027-10-05"],
};

function buildRows(): TStockRow[] {
  const rows: TStockRow[] = [];
  demoProducts.forEach((product, index) => {
    if (product.onHand === 0) return;
    const aisle = String.fromCharCode(65 + (index % 4));
    const shelf = (slot: number) => `${aisle}-${(index % 5) + 1}-${String(slot).padStart(2, "0")}`;
    if (!product.tracksBatches) {
      rows.push({
        id: `${product.id}-1`,
        productId: product.id,
        warehouseName: dhaka,
        shelf: shelf(index + 3),
        batch: "",
        expiry: "",
        quantity: product.onHand,
      });
      return;
    }
    const [firstExpiry, secondExpiry] = expiries[product.id] ?? ["2027-06-01", "2027-09-01"];
    const first = Math.round(product.onHand * 0.6);
    const prefix = product.name
      .replace(/[^A-Za-z]/g, "")
      .slice(0, 2)
      .toUpperCase();
    rows.push(
      {
        id: `${product.id}-1`,
        productId: product.id,
        warehouseName: dhaka,
        shelf: shelf(index + 3),
        batch: `${prefix}-2610`,
        expiry: firstExpiry,
        quantity: first,
      },
      {
        id: `${product.id}-2`,
        productId: product.id,
        warehouseName: chattogram,
        shelf: shelf(index + 7),
        batch: `${prefix}-2611`,
        expiry: secondExpiry,
        quantity: product.onHand - first,
      },
    );
  });
  return rows;
}

export const demoStockRows: TStockRow[] = buildRows();

// 18 pieces in total, the same as the Products page shows.
export const demoQuarantineRows: TQuarantineRow[] = [
  { productId: "p-001", warehouseName: chattogram, quantity: 6 },
  { productId: "p-002", warehouseName: dhaka, quantity: 8 },
  { productId: "p-007", warehouseName: chattogram, quantity: 4 },
];

// Pieces on the way from open purchase orders, by product.
export const demoIncoming: Record<string, { quantity: number; reference: string; due: string }> = {
  "p-005": { quantity: 600, reference: "PO-1043", due: "2026-12-23" },
  "p-007": { quantity: 150, reference: "PO-1044", due: "2026-12-22" },
};

// Pieces sold on an average day over the last 30 days, used for the "when it runs out" estimate.
export const demoDailySales: Record<string, number> = {
  "p-001": 24,
  "p-002": 30,
  "p-003": 3,
  "p-006": 6,
  "p-007": 10,
  "p-008": 40,
  "p-012": 8,
};

export const demoMovements: TMovement[] = [
  mv(
    "m-01",
    "2026-12-18T10:42",
    "received",
    "p-001",
    "MJ-2611",
    chattogram,
    "C-2-02",
    96,
    "GRN-231",
    "receiving",
    "Rafi H.",
  ),
  mv(
    "m-02",
    "2026-12-18T10:40",
    "to_quarantine",
    "p-001",
    "MJ-2611",
    chattogram,
    "Q-01",
    6,
    "GRN-231",
    "receiving",
    "Rafi H.",
  ),
  mv(
    "m-03",
    "2026-12-18T09:58",
    "out_for_delivery",
    "p-007",
    "BA-2610",
    dhaka,
    "A-3-12",
    -60,
    "SO-5531",
    "sales-orders",
    "Mitu S.",
  ),
  mv(
    "m-04",
    "2026-12-18T09:20",
    "reserved",
    "p-007",
    "BA-2610",
    dhaka,
    "A-3-12",
    10,
    "SO-5531 · City Mart",
    "sales-orders",
    "System",
  ),
  mv(
    "m-05",
    "2026-12-17T09:15",
    "transfer_in",
    "p-012",
    "TE-2611",
    chattogram,
    "C-1-04",
    19,
    "TR-117",
    "transfers",
    "Arif K.",
  ),
  mv(
    "m-06",
    "2026-12-16T17:30",
    "transfer_out",
    "p-012",
    "TE-2610",
    dhaka,
    "B-1-04",
    -20,
    "TR-117",
    "transfers",
    "Arif K.",
  ),
  mv(
    "m-07",
    "2026-12-16T15:05",
    "count_correction",
    "p-003",
    "",
    dhaka,
    "B-2-06",
    -2,
    "CNT-012 · Damaged",
    "",
    "Nusrat A.",
  ),
  mv(
    "m-08",
    "2026-12-16T11:20",
    "shop_return",
    "p-002",
    "CR-2610",
    dhaka,
    "Q-01",
    12,
    "RET-033",
    "returns",
    "Mitu S.",
  ),
  mv(
    "m-09",
    "2026-12-16T10:02",
    "out_for_delivery",
    "p-001",
    "MJ-2610",
    dhaka,
    "A-3-12",
    -24,
    "SO-5519",
    "sales-orders",
    "Mitu S.",
  ),
  mv(
    "m-10",
    "2026-12-15T16:48",
    "received",
    "p-012",
    "TE-2611",
    chattogram,
    "C-1-04",
    400,
    "GRN-219",
    "receiving",
    "Shila P.",
  ),
  mv(
    "m-11",
    "2026-12-15T14:10",
    "out_for_delivery",
    "p-008",
    "",
    dhaka,
    "D-1-10",
    -120,
    "SO-5502",
    "sales-orders",
    "Mitu S.",
  ),
  mv(
    "m-12",
    "2026-12-15T11:30",
    "received",
    "p-006",
    "",
    dhaka,
    "C-2-06",
    200,
    "GRN-218",
    "receiving",
    "Rafi H.",
  ),
  mv(
    "m-13",
    "2026-12-14T16:00",
    "count_correction",
    "p-009",
    "",
    dhaka,
    "B-4-08",
    -1,
    "CNT-011 · Lost",
    "",
    "Arif K.",
  ),
  mv(
    "m-14",
    "2026-12-14T10:12",
    "reserved",
    "p-001",
    "MJ-2610",
    dhaka,
    "A-3-12",
    34,
    "SO-5527 · FreshCart",
    "sales-orders",
    "System",
  ),
  mv(
    "m-15",
    "2026-12-13T15:44",
    "to_quarantine",
    "p-007",
    "BA-2611",
    chattogram,
    "Q-01",
    4,
    "GRN-229",
    "receiving",
    "Shila P.",
  ),
  mv(
    "m-16",
    "2026-12-13T15:40",
    "received",
    "p-007",
    "BA-2611",
    chattogram,
    "C-2-02",
    150,
    "GRN-229",
    "receiving",
    "Shila P.",
  ),
  mv(
    "m-17",
    "2026-12-12T13:25",
    "transfer_out",
    "p-003",
    "",
    dhaka,
    "B-2-06",
    -10,
    "TR-115",
    "transfers",
    "Arif K.",
  ),
  mv(
    "m-18",
    "2026-12-12T09:05",
    "out_for_delivery",
    "p-002",
    "CR-2610",
    dhaka,
    "A-1-04",
    -48,
    "SO-5498",
    "sales-orders",
    "Mitu S.",
  ),
  mv(
    "m-19",
    "2026-12-11T17:20",
    "received",
    "p-002",
    "CR-2611",
    chattogram,
    "C-1-02",
    480,
    "GRN-214",
    "receiving",
    "Shila P.",
  ),
  mv(
    "m-20",
    "2026-12-11T10:00",
    "count_correction",
    "p-001",
    "MJ-2610",
    dhaka,
    "A-3-12",
    -1,
    "CNT-010 · Damaged",
    "",
    "Arif K.",
  ),
];

function mv(
  id: string,
  at: string,
  type: TMovement["type"],
  productId: string,
  batch: string,
  warehouseName: string,
  place: string,
  change: number,
  reference: string,
  referencePath: string,
  by: string,
): TMovement {
  return {
    id,
    at,
    type,
    productId,
    batch,
    warehouseName,
    place,
    change,
    reference,
    referencePath,
    by,
  };
}

export const demoQuarantineTotal = demoQuarantine;
