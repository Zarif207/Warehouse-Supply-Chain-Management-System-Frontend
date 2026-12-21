import { compareMoney, subtractMoney } from "@/lib/money";
import type { TShopBill } from "./payments.types";

export type TAllocationRow = {
  bill: TShopBill;
  dueBefore: string;
  dueAfter: string;
};

export type TAllocation = {
  rows: TAllocationRow[];
  // Money above what all unpaid orders need stays as the shop's balance for the next order.
  extra: string;
};

export function getBillDue(bill: TShopBill) {
  return subtractMoney(bill.totalAmount, bill.amountPaid);
}

export function getUnpaidBills(bills: TShopBill[]) {
  return bills
    .filter((bill) => compareMoney(getBillDue(bill), "0.00") === 1)
    .sort((a, b) => (a.deliveredAt ?? a.createdAt).localeCompare(b.deliveredAt ?? b.createdAt));
}

// Preview of the server rule: a payment goes to the oldest unpaid order first. The server decides
// the real split; this only shows what the user can expect.
export function previewAllocation(bills: TShopBill[], amount: string): TAllocation {
  let left = amount;
  const rows = getUnpaidBills(bills).map((bill) => {
    const dueBefore = getBillDue(bill);
    const applies = compareMoney(left, dueBefore) === 1 ? dueBefore : left;
    left = subtractMoney(left, applies);
    return { bill, dueBefore, dueAfter: subtractMoney(dueBefore, applies) };
  });
  return { rows, extra: left };
}
