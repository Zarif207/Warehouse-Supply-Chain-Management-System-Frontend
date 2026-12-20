import { z } from "zod";
import { moneySchema, refSchema, type TMoney } from "@/types/api/common";

// Shape of `GET /shops` and `GET /shops/{id}`, from `mock-data/api/shops*.json`.
const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

export const shopSchema = z.object({
  id: z.string(),
  name: z.string(),
  contactPerson: z.string().nullable(),
  // Unique per company: the same shop must not be added twice.
  phone: z.string(),
  email: z.string().nullable(),
  area: z.string().nullable(),
  address: z.string().nullable(),
  homeWarehouse: warehouseRefSchema.nullable(),
  // The sales rep who looks after this shop.
  assignedSr: refSchema.nullable(),
  // BDT. A new order above this shows a warning; the manager can still confirm it with a reason.
  creditLimit: moneySchema,
  paymentTermsDays: z.number(),
  addedBy: refSchema.nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  // BDT the shop still has to pay (baki), and BDT it has paid in advance or extra.
  due: moneySchema,
  balance: moneySchema,
  // Days since the oldest unpaid bill, or null when nothing is unpaid.
  oldestUnpaidDays: z.number().nullable(),
  isOverdue: z.boolean(),
});
export type TShop = z.infer<typeof shopSchema>;

export type TShopFilters = {
  query: string;
  // "all", or one of the `dues` filters below.
  dues: string;
};

export const duesFilters = ["overdue", "due", "over", "balance"] as const;

// What the add and edit form collects. Credit terms are only sent by the owner and managers.
export type TShopFormValues = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  area: string;
  homeWarehouseId: string;
  creditLimit?: TMoney;
  paymentTermsDays?: number;
};

export const defaultPaymentDays = 15;

// One order bill of a shop. What is still due on it is bill minus paid.
// DEMO LEDGER: bills and payments belong to the selling change (`integrate-sales-fulfillment-api`).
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
