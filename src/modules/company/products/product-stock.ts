import type { TMovement } from "@/modules/company/inventory/inventory.types";
import type { TProduct } from "./products.types";

export type TStockLevel = "ok" | "low" | "out";

// The same rule as the server's "low" and "out" filters: free pieces against the reorder point.
export function getStockLevel(product: TProduct): TStockLevel {
  const { available } = product.stock;
  if (available <= 0) return "out";
  if (product.reorderPoint !== null && available <= product.reorderPoint) return "low";
  return "ok";
}

// Pieces on hand at the end of each day that has a movement, oldest first, walked back from today's
// figure. `movements` are newest first. Quarantine is not part of "on hand".
export function getDailyOnHand(movements: TMovement[], onHand: number) {
  const days = new Map<string, number>();
  let balance = onHand;
  for (const movement of movements) {
    const day = movement.createdAt.slice(0, 10);
    if (!days.has(day)) days.set(day, balance);
    if (movement.shelf.type !== "QUARANTINE") balance -= movement.quantityDelta;
  }
  return [...days].reverse();
}
