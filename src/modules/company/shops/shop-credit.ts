import type { TShop } from "./shops.types";

export function isOverLimit(shop: TShop) {
  return shop.due > shop.creditLimit;
}
