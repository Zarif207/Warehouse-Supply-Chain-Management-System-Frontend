import { compareMoney, subtractMoney } from "@/lib/money";
import type { TShop } from "./shops.types";

// DM-47: one signed amount. Positive: the shop owes this much. Negative: it paid in advance.
// The mock data still sends `due` and `balance` separately, so the signed value is built here.
export function getBalanceDue(shop: TShop) {
  return subtractMoney(shop.due, shop.balance);
}

export function hasDue(shop: TShop) {
  return compareMoney(getBalanceDue(shop), "0") > 0;
}

export function hasAdvance(shop: TShop) {
  return compareMoney(getBalanceDue(shop), "0") < 0;
}

export function isOverLimit(shop: TShop) {
  return compareMoney(getBalanceDue(shop), shop.creditLimit) > 0;
}

// A shop is overdue when its oldest unpaid bill is older than its payment days.
export function getOverdueDays(shop: TShop) {
  if (shop.oldestUnpaidDays === null) return 0;
  return Math.max(0, shop.oldestUnpaidDays - shop.paymentTermsDays);
}

export function isOverdue(shop: TShop) {
  return shop.isOverdue;
}
