import { addMoney, compareMoney, subtractMoney } from "@/lib/money";
import type { TShopBill } from "../invoices.types";
import { billOpen, isPositive } from "../money";

// The open orders in the order the server fills them: the chosen one, then the oldest delivery.
export function openBills(bills: TShopBill[], chosenId: string | undefined) {
  const open = bills
    .filter((bill) => isPositive(billOpen(bill)))
    .sort(
      (a, b) =>
        (a.deliveredAt ?? "").localeCompare(b.deliveredAt ?? "") || a.id.localeCompare(b.id),
    );
  return [...open].sort((a, b) => Number(b.id === chosenId) - Number(a.id === chosenId));
}

// How much of an amount each open order gets. What is left over goes to the due from before the
// first order.
export function splitAmount(bills: TShopBill[], amount: string) {
  const parts: Record<string, string> = {};
  let left = addMoney(amount);
  for (const bill of bills) {
    const open = billOpen(bill);
    const part = compareMoney(left, open) === 1 ? open : left;
    parts[bill.id] = part;
    left = subtractMoney(left, part);
  }
  return parts;
}
