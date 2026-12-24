import { addMoney } from "@/lib/money";
import type { TSupplierPayables } from "./suppliers.types";

export function getDebitTotal(payables: TSupplierPayables) {
  return addMoney("0", ...payables.debitNotes.map((note) => note.amount));
}

// PRD: amount to pay = good pieces x buying price - debit notes - payments already made.
// The opening due of a supplier that existed before StockFlow counts as good value.
export function getGoodValue(payables: TSupplierPayables) {
  return addMoney(payables.openingDue, ...payables.receipts.map((receipt) => receipt.goodValue));
}

// BDT already paid. A reversal entry carries a negative amount, so a plain sum is the net paid.
export function getPaidTotal(payables: TSupplierPayables) {
  return addMoney("0", ...payables.payments.map((payment) => payment.amount));
}
