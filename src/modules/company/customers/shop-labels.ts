import { compareMoney, formatMoney, subtractMoney } from "@/lib/money";
import type { TShop } from "./customers.types";

export function callHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

// The amount without "BDT", where the page already says what the numbers are.
export function formatAmount(value: string) {
  return formatMoney(value).replace("BDT ", "");
}

// How much of the credit limit is used, from 0 to 100. Owing anything with no limit is all of it.
export function usedShare(shop: Pick<TShop, "due" | "creditLimit">) {
  if (compareMoney(shop.due, "0") <= 0) return 0;
  if (compareMoney(shop.creditLimit, "0") <= 0) return 100;
  return Math.min(100, Math.round((Number(shop.due) / Number(shop.creditLimit)) * 100));
}

// What the shop can still order before its limit. Money paid ahead adds to it.
export function canStillBuy(shop: Pick<TShop, "due" | "balance" | "creditLimit">) {
  const left = subtractMoney(shop.creditLimit, subtractMoney(shop.due, shop.balance));
  return compareMoney(left, "0") > 0 ? left : "0.00";
}
