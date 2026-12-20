import type { TProduct } from "@/modules/company/products/products.types";
import { getStockLevel } from "@/modules/company/products/product-stock";
import type { TMovement, TMovementType, TQuarantineRow, TStockRow } from "./inventory.types";

export const movementLabels: Record<TMovementType, string> = {
  received: "Received",
  to_quarantine: "To quarantine",
  reserved: "Reserved",
  out_for_delivery: "Out for delivery",
  transfer_in: "Transfer in",
  transfer_out: "Transfer out",
  count_correction: "Count correction",
  shop_return: "Shop return",
};

// Days from today to an ISO date. UTC keeps server and browser output identical.
export function daysUntil(isoDate: string, today: string) {
  return Math.round(
    (Date.parse(`${isoDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000,
  );
}

export type TProductStock = {
  product: TProduct;
  rows: TStockRow[];
  onHand: number;
  reserved: number;
  // PRD: available = in the warehouse - reserved (quarantine is already outside on hand).
  available: number;
  quarantine: number;
  nextExpiry: string;
  // Shelf codes, the first one shown in the table.
  shelves: string[];
  needsAttention: boolean;
  statusLabel: string;
};

// Stock of one product limited to the warehouses chosen. "all" counts every warehouse.
export function getProductStock(
  product: TProduct,
  rows: TStockRow[],
  quarantineRows: TQuarantineRow[],
  warehouse: string,
  today: string,
): TProductStock {
  const own = rows.filter(
    (row) =>
      row.productId === product.id && (warehouse === "all" || row.warehouseName === warehouse),
  );
  const onHand = own.reduce((sum, row) => sum + row.quantity, 0);
  // Reserved pieces are tracked per product, so a warehouse view shows its share of the stock.
  const share = product.onHand === 0 ? 0 : onHand / product.onHand;
  const reserved = Math.round(product.reserved * share);
  const quarantine = quarantineRows
    .filter(
      (row) =>
        row.productId === product.id && (warehouse === "all" || row.warehouseName === warehouse),
    )
    .reduce((sum, row) => sum + row.quantity, 0);
  const expiries = own
    .map((row) => row.expiry)
    .filter(Boolean)
    .sort();
  const nextExpiry = expiries[0] ?? "";
  // The reorder point covers all warehouses, so the level uses the product total, not this view.
  const level = getStockLevel(product);
  const expiresInDays = nextExpiry ? daysUntil(nextExpiry, today) : Infinity;

  let statusLabel = "In stock";
  if (level === "out") statusLabel = "Out of stock";
  else if (level === "low") statusLabel = "Low stock";
  else if (expiresInDays <= 30) statusLabel = `Expires in ${expiresInDays} days`;

  return {
    product,
    rows: own,
    onHand,
    reserved,
    available: Math.max(onHand - reserved, 0),
    quarantine,
    nextExpiry,
    shelves: own.map((row) => row.shelf),
    needsAttention: statusLabel !== "In stock",
    statusLabel,
  };
}

export type TRunOut = {
  // Whole days the available pieces last at the recent sales rate. null when nothing sells.
  daysLeft: number | null;
  dailySales: number;
};

export function getRunOut(available: number, dailySales: number): TRunOut {
  if (dailySales <= 0) return { daysLeft: null, dailySales };
  return { daysLeft: Math.floor(available / dailySales), dailySales };
}

// Batches in the order picking takes them: the soonest expiry first (FEFO). Expired batches are
// never picked, so they come last with no pick position.
export function getPickOrder(rows: TStockRow[], today: string) {
  const sorted = [...rows].sort((a, b) => (a.expiry || "9999").localeCompare(b.expiry || "9999"));
  let position = 0;
  return sorted.map((row) => {
    const expired = row.expiry !== "" && daysUntil(row.expiry, today) < 0;
    if (!expired) position += 1;
    return { row, position: expired ? 0 : position };
  });
}

export function getMovementTotals(movements: TMovement[]) {
  // A reservation promises pieces but none leave or enter the building, so it is not counted.
  const physical = movements.filter((movement) => movement.type !== "reserved");
  return {
    unitsIn: physical.filter((m) => m.change > 0).reduce((sum, m) => sum + m.change, 0),
    unitsOut: physical.filter((m) => m.change < 0).reduce((sum, m) => sum + m.change, 0),
    corrections: movements
      .filter((m) => m.type === "count_correction")
      .reduce((sum, m) => sum + m.change, 0),
    entries: movements.length,
  };
}

export function toCsv(rows: string[][]) {
  return rows
    .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
}
