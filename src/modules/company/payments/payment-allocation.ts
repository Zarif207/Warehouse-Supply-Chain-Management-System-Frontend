import { getBillDue } from "@/modules/company/shops/shop-ledger";
import type { TShopBill } from "@/modules/company/shops/shops.types";
import type { TAllocationMode } from "./payments.types";

export type TAllocationRow = {
  bill: TShopBill;
  dueBefore: number;
  dueAfter: number;
};

export type TAllocation = {
  rows: TAllocationRow[];
  // Money above what the chosen orders need stays as the shop's balance for the next order.
  extra: number;
};

export function getUnpaidBills(bills: TShopBill[]) {
  return bills.filter((bill) => getBillDue(bill) > 0).sort((a, b) => a.date.localeCompare(b.date));
}

// PRD: a payment goes to the oldest unpaid order first, or to one order the user chooses.
export function allocatePayment(
  bills: TShopBill[],
  amount: number,
  mode: TAllocationMode,
  billId: string,
): TAllocation {
  const unpaid = getUnpaidBills(bills);
  const targets = mode === "oldest" ? unpaid : unpaid.filter((bill) => bill.id === billId);
  let left = amount;

  const rows = unpaid.map((bill) => {
    const dueBefore = getBillDue(bill);
    const applies = targets.includes(bill) ? Math.min(left, dueBefore) : 0;
    left -= applies;
    return { bill, dueBefore, dueAfter: dueBefore - applies };
  });

  return { rows, extra: left };
}
