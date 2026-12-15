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
};

export type TShopFormValues = Pick<
  TShop,
  "name" | "contactPerson" | "phone" | "email" | "area" | "creditLimit" | "paymentDays"
>;

export const defaultPaymentDays = 15;
