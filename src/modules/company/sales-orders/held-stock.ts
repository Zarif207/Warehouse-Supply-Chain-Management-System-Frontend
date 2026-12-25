import { todayInDhaka } from "@/lib/formatDate";
import type { TProductStock } from "./sales-orders.types";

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

// Which pieces a confirmation would hold: the batch that expires first goes first (PRD, Sales
// orders). The server decides; this only shows what to expect.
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
