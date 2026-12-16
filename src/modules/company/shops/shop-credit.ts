import type { TShop } from "./shops.types";

export function isOverLimit(shop: TShop) {
  return shop.due > shop.creditLimit;
}

// A shop is overdue when its oldest unpaid bill is older than its payment days.
export function getOverdueDays(shop: TShop) {
  if (shop.oldestUnpaidDays === null) return 0;
  return Math.max(0, shop.oldestUnpaidDays - shop.paymentDays);
}

export function isOverdue(shop: TShop) {
  return getOverdueDays(shop) > 0;
}
