import type { TMovement, TMovementType, TStockLocation } from "./inventory.types";

// One label map for every screen that shows a movement type.
export const movementLabels: Record<TMovementType, string> = {
  OPENING: "Opening stock",
  RECEIVE: "Received",
  PUTAWAY: "Put away",
  RELOCATE: "Moved shelf",
  DISPATCH: "Out for delivery",
  RETURN_IN: "Shop return",
  PUT_BACK: "Put back",
  DISPOSE: "Disposed",
  RETURN_TO_SUPPLIER: "Returned to supplier",
  TRANSFER_OUT: "Transfer out",
  TRANSFER_IN: "Transfer in",
  COUNT_ADJUSTMENT: "Count correction",
};

// Days from today to an ISO date. UTC keeps server and browser output identical.
export function daysUntil(isoDate: string, today: string) {
  return Math.round(
    (Date.parse(`${isoDate}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000,
  );
}

// Where a movement's reference opens, as a path after the workspace, or null when there is no page.
export function getReferencePath(referenceType: string | null, referenceId: string | null) {
  if (!referenceType || !referenceId) return null;
  if (referenceType === "SALES_ORDER") return `sales-orders/${referenceId}`;
  if (referenceType === "PURCHASE_ORDER") return `purchase-orders/${referenceId}`;
  if (referenceType === "TRANSFER") return `transfers/${referenceId}`;
  return null;
}

// Batches in the order picking takes them: the soonest expiry first (FEFO). Expired and blocked
// batches are never picked, so they come last with no pick position.
export function getPickOrder<TLocation extends TStockLocation>(
  locations: TLocation[],
  today: string,
) {
  const sorted = [...locations].sort((a, b) =>
    (a.batch?.expiryDate || "9999").localeCompare(b.batch?.expiryDate || "9999"),
  );
  let position = 0;
  return sorted.map((location) => {
    const expiry = location.batch?.expiryDate;
    const expired = !!expiry && daysUntil(expiry, today) < 0;
    const blocked = location.batch?.status === "BLOCKED";
    if (!expired && !blocked) position += 1;
    return { location, position: expired || blocked ? 0 : position };
  });
}

export function getMovementTotals(movements: TMovement[]) {
  return {
    unitsIn: movements
      .filter((m) => m.quantityDelta > 0)
      .reduce((sum, m) => sum + m.quantityDelta, 0),
    unitsOut: movements
      .filter((m) => m.quantityDelta < 0)
      .reduce((sum, m) => sum + m.quantityDelta, 0),
    corrections: movements
      .filter((m) => m.movementType === "COUNT_ADJUSTMENT")
      .reduce((sum, m) => sum + m.quantityDelta, 0),
    entries: movements.length,
  };
}

export function toCsv(rows: string[][]) {
  return rows
    .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
    .join("\r\n");
}
