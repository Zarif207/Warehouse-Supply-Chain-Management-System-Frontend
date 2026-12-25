import type { TProduct } from "./products.types";

export type TStockLevel = "ok" | "low" | "out";

// The same rule as the server's "low" and "out" filters: free pieces against the reorder point.
export function getStockLevel(product: TProduct): TStockLevel {
  const { available } = product.stock;
  if (available <= 0) return "out";
  if (product.reorderPoint !== null && available <= product.reorderPoint) return "low";
  return "ok";
}
