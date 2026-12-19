import type { TSupplier, TSupplierDebitNote } from "./suppliers.types";

export function getDebitTotal(debitNotes: TSupplierDebitNote[]) {
  return debitNotes.reduce((sum, note) => sum + note.amount, 0);
}

// PRD: amount to pay = good pieces x buying price - debit notes - payments already made.
// "owed" on the supplier is already net of debit notes, so the good-pieces figure adds them back.
export function getGoodValue(supplier: TSupplier, debitNotes: TSupplierDebitNote[]) {
  return supplier.owed + getDebitTotal(debitNotes);
}
