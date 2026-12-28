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

// Damaged or returned goods, and goods still to be put on a shelf.
const unpickedShelves = ["QUARANTINE", "RECEIVING"];

// Batches in the order picking takes them: the soonest expiry first (FEFO). Expired and blocked
// batches and goods in quarantine or receiving are never picked, so they get no pick position.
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
    const held = expired || blocked || unpickedShelves.includes(location.shelf.type);
    if (!held) position += 1;
    return { location, position: held ? 0 : position };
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

// A shelf in plain words; the codes of the receiving and quarantine areas are not shown.
export function shelfPlace(shelf: TMovement["shelf"]) {
  if (shelf.type === "RECEIVING") return "the receiving area";
  return shelf.type === "QUARANTINE" ? "quarantine" : shelf.code;
}

const movesPieces = (type: TMovementType) => type === "PUTAWAY" || type === "RELOCATE";

export function movementTitle(movement: TMovement) {
  const { movementType, quantityDelta, referenceNumber, shelf } = movement;
  const label = movementLabels[movementType];
  if (!movesPieces(movementType) && referenceNumber) {
    return `${label}${movementType === "RECEIVE" ? " on" : ""} ${referenceNumber}`;
  }
  const side = quantityDelta > 0 ? (movesPieces(movementType) ? "onto" : "into") : "out of";
  return `${label}, ${side} ${shelfPlace(shelf)}`;
}

export function movementDot(movement: TMovement) {
  if (movesPieces(movement.movementType)) return "bg-pack-blue";
  return movement.quantityDelta > 0 ? "bg-success" : "bg-pack-amber";
}

// A move is written twice, out of one shelf and onto another. When both halves are loaded, only
// the "onto" row stays and carries where the pieces came from.
export function joinMoves(movements: TMovement[]) {
  const keyOf = (m: TMovement) =>
    [
      m.movementGroupId ?? m.createdAt,
      m.movementType,
      m.product.id,
      m.batch?.id,
      Math.abs(m.quantityDelta),
    ].join("|");
  const taken = new Map<string, TMovement>();
  const put = new Set<string>();
  for (const movement of movements) {
    if (!movesPieces(movement.movementType)) continue;
    if (movement.quantityDelta > 0) put.add(keyOf(movement));
    else taken.set(keyOf(movement), movement);
  }
  return movements
    .filter((m) => !movesPieces(m.movementType) || m.quantityDelta > 0 || !put.has(keyOf(m)))
    .map((movement) => ({
      movement,
      source:
        movesPieces(movement.movementType) && movement.quantityDelta > 0
          ? taken.get(keyOf(movement))
          : undefined,
    }));
}
