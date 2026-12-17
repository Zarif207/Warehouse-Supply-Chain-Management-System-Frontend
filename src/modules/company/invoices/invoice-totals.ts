import type { TInvoiceVersion } from "./invoices.types";

export function getSubtotal(version: TInvoiceVersion) {
  return version.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

export function getTotal(version: TInvoiceVersion) {
  return getSubtotal(version) - version.discount;
}

// New total due: this bill minus what was paid, plus what the shop already owed.
export function getNewDue(version: TInvoiceVersion) {
  return getTotal(version) - version.paid + version.earlierDue;
}
