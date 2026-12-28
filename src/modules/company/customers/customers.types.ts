import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// `GET /shops`, `GET /shops/{id}` and the answers of creating and changing credit terms.
export const shopSchema = z.object({
  id: z.string(),
  name: z.string(),
  contactPerson: z.string().nullable(),
  // Unique per company: the same shop cannot be added twice.
  phone: z.string(),
  email: z.string().nullable(),
  area: z.string().nullable(),
  address: z.string().nullable(),
  homeWarehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }).nullable(),
  // The sales rep who looks after this shop.
  assignedSr: refSchema.nullable(),
  creditLimit: moneySchema,
  paymentTermsDays: z.number(),
  addedBy: refSchema,
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  // What the shop still has to pay, and what it has paid ahead.
  due: moneySchema,
  balance: moneySchema,
  oldestUnpaidDays: z.number().nullable(),
  isOverdue: z.boolean(),
});
export type TShop = z.infer<typeof shopSchema>;

export const shopBillSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  deliveredAt: z.string().nullable(),
  dueDate: z.string().nullable(),
  totalAmount: moneySchema,
  amountPaid: moneySchema,
  isOverdue: z.boolean(),
  createdAt: z.string(),
});
export type TShopBill = z.infer<typeof shopBillSchema>;

export const shopPaymentSchema = z.object({
  id: z.string(),
  amount: moneySchema,
  method: z.enum(["CASH", "BKASH", "NAGAD", "BANK_TRANSFER"]),
  paidOn: z.string(),
  deliveryId: z.string().nullable(),
  receivedBy: refSchema,
  // A reversal is a new payment that points at the one it takes back.
  reversesPaymentId: z.string().nullable(),
  createdAt: z.string(),
});
export type TShopPayment = z.infer<typeof shopPaymentSchema>;

// Goods the shop gave back; the credit came off what it owes.
export const shopReturnSchema = z.object({
  id: z.string(),
  returnNumber: z.string(),
  creditAmount: moneySchema,
  createdAt: z.string(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
});

// `GET /shops/{id}/payments`, the parts the shop page reads.
export const shopLedgerSchema = z.object({
  due: moneySchema,
  balance: moneySchema,
  // Owed from before the shop used StockFlow.
  openingDue: moneySchema,
  bills: z.array(shopBillSchema),
  payments: z.array(shopPaymentSchema),
  returns: z.array(shopReturnSchema).default([]),
});
export type TShopLedger = z.infer<typeof shopLedgerSchema>;

export const shopSellerSchema = z.object({
  id: z.string(),
  name: z.string(),
  warehouses: z.array(z.object({ id: z.string() })),
});
export type TShopSeller = z.infer<typeof shopSellerSchema>;

export type TShopFilters = {
  search: string;
  // One of the `dues` filters of the API, or "" for every shop.
  dues: "" | "due" | "overdue" | "over";
};

// Body of `POST /shops`. A field left out keeps the default of the server.
export type TNewShop = {
  name: string;
  contactPerson?: string;
  phone: string;
  email?: string;
  area?: string;
  address?: string;
  homeWarehouseId: string;
  assignedStaffMemberId?: string;
  creditLimit?: string;
  paymentTermsDays?: number;
};

export type TCreditTermsBody = { creditLimit?: string; paymentTermsDays?: number };

// The server's own default for a new shop.
export const defaultPaymentDays = 15;
