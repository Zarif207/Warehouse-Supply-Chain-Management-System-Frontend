import type { TProduct } from "./products.types";

export type TStockLevel = "ok" | "low" | "out";

export function getStockLevel(product: TProduct): TStockLevel {
  if (product.onHand === 0) return "out";
  if (product.onHand < product.reorderPoint) return "low";
  return "ok";
}
