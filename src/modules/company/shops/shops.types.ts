export type TShop = {
  id: string;
  name: string;
  contactPerson: string;
  // Unique per company: the same shop must not be added twice.
  phone: string;
  email: string;
  area: string;
  // BDT. A new order above this shows a warning; the manager can still confirm it with a reason.
  creditLimit: number;
  paymentDays: number;
  // BDT the shop still has to pay (baki).
  due: number;
  // BDT the shop has paid in advance or extra.
  balance: number;
  // The sales rep who looks after this shop.
  salesRep: string;
  // Days since the oldest unpaid bill, or null when nothing is unpaid.
  oldestUnpaidDays: number | null;
};

export type TShopFormValues = Pick<
  TShop,
  "name" | "contactPerson" | "phone" | "email" | "area" | "creditLimit" | "paymentDays"
>;

export const defaultPaymentDays = 15;

// One order bill of a shop. What is still due on it is bill minus paid.
export type TShopBill = {
  id: string;
  orderNumber: string;
  // ISO date, for example "2026-12-15".
  date: string;
  bill: number;
  paid: number;
};

export type TShopEntryKind = "payment" | "return" | "opening";

// Money collected by staff or an SR is "with the collector" until a manager confirms it.
export type TPaymentState = "received" | "with_collector" | "handed_in";

export type TShopEntry = {
  id: string;
  date: string;
  text: string;
  // Shown on the right: the amount, or what a return took off the bill.
  amountLabel: string;
  kind: TShopEntryKind;
  state?: TPaymentState;
};

export type TShopLedger = {
  bills: TShopBill[];
  entries: TShopEntry[];
};
