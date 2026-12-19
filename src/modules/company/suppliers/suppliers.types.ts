export type TSupplier = {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  // A supplier who logs in answers purchase orders in the portal. Others are called by phone.
  usesPortal: boolean;
  openOrders: number;
  // What the supplier sells, shown under the name.
  supplies: string;
  // BDT for good pieces received, minus debit notes.
  owed: number;
  // BDT already paid to this supplier.
  paid: number;
  // BDT the company still has to pay this supplier (owed minus paid).
  payable: number;
};

export type TSupplierFormValues = Pick<
  TSupplier,
  "name" | "contactPerson" | "phone" | "email" | "address" | "usesPortal"
>;

// One delivery checked at receiving. Missing is what the order expected but did not arrive.
export type TSupplierDelivery = {
  id: string;
  receiptNumber: string;
  // ISO date.
  date: string;
  good: number;
  damaged: number;
  missing: number;
};

// A debit note lowers what the company owes, for pieces found bad after receiving.
export type TSupplierDebitNote = {
  id: string;
  number: string;
  text: string;
  amount: number;
  seenBySupplier: boolean;
};

export type TPaymentMethod = "Bank transfer" | "Cash" | "bKash" | "Cheque";

export const paymentMethods: TPaymentMethod[] = ["Bank transfer", "Cash", "bKash", "Cheque"];

// Payments cannot be edited or deleted. A mistake is fixed with a new entry.
export type TSupplierPayment = {
  id: string;
  // ISO date.
  date: string;
  amount: number;
  method: TPaymentMethod;
  note: string;
  recordedBy: string;
};

export type TSupplierPaymentValues = Pick<TSupplierPayment, "date" | "amount" | "method" | "note">;

export type TSupplierLedger = {
  // Days the supplier needs to deliver; the reorder planner uses it.
  deliveryDays: number;
  deliveries: TSupplierDelivery[];
  debitNotes: TSupplierDebitNote[];
  payments: TSupplierPayment[];
};
