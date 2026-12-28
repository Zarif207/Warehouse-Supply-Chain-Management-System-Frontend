import { todayInDhaka } from "@/lib/formatDate";
import type { TProductStock, TSalesOrderItem } from "./sales-orders.types";

// One shelf and batch with goods that can still be sold.
export type TFreeShelf = {
  id: string;
  code: string;
  batchNumber: string | null;
  expiryDate: string | null;
  free: number;
  // How many of them this order will hold.
  held: number;
};

// The server's answer of what would be held, laid over the free shelves, held ones first.
export function holdAsPlanned(
  shelves: TFreeShelf[],
  planned: NonNullable<TSalesOrderItem["planned"]>,
): TFreeShelf[] {
  const held = new Map(
    planned.map((hold) => [`${hold.shelf.id}:${hold.batch?.id ?? ""}`, hold.quantity]),
  );
  return shelves
    .map((shelf) => ({ ...shelf, held: held.get(shelf.id) ?? 0 }))
    .sort((a, b) => Number(b.held > 0) - Number(a.held > 0));
}

// The free shelves, with an estimate of the hold when the server sends none: the batch that expires
// first goes first (PRD, Sales orders).
export function shelvesToHold(
  stock: TProductStock,
  warehouseId: string,
  need: number,
): TFreeShelf[] {
  const today = todayInDhaka();
  const locations = stock.warehouses.find((item) => item.warehouse.id === warehouseId)?.locations;
  const free = (locations ?? [])
    .filter((location) => location.shelf.type === "SHELF")
    .filter((location) => (location.batch?.expiryDate?.slice(0, 10) ?? today) >= today)
    .map((location) => ({
      id: `${location.shelf.id}:${location.batch?.id ?? ""}`,
      code: location.shelf.code,
      batchNumber: location.batch?.batchNumber ?? null,
      expiryDate: location.batch?.expiryDate ?? null,
      free: location.onHand - location.reserved,
    }))
    .filter((location) => location.free > 0)
    .sort(
      (a, b) =>
        (a.expiryDate ?? "9999").localeCompare(b.expiryDate ?? "9999") ||
        a.code.localeCompare(b.code),
    );

  let left = need;
  return free.map((location) => {
    const held = Math.min(left, location.free);
    left -= held;
    return { ...location, held };
  });
}
