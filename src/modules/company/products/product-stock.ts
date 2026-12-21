import type { TProduct } from "./products.types";

export type TStockLevel = "ok" | "low" | "out";

export function getStockLevel(product: TProduct): TStockLevel {
  if (product.stock.onHand === 0) return "out";
  if (product.stock.onHand < product.reorderPoint) return "low";
  return "ok";
}
