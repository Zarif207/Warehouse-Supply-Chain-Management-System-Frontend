import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Shape of `GET /suppliers` and `GET /suppliers/{id}`, from `mock-data/api/suppliers*.json`.
export const portalStatuses = ["NONE", "INVITED", "ACTIVE"] as const;

export const supplierSchema = z.object({
  id: z.string(),
  name: z.string(),
  contactPerson: z.string().nullable(),
  phone: z.string(),
  email: z.string().nullable(),
  address: z.string().nullable(),
  city: z.string().nullable(),
  // Days the supplier needs to deliver; the reorder planner uses it.
  leadTimeDays: z.number(),
  paymentTermsDays: z.number(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  // BDT the company still has to pay: good pieces received, minus debit notes and payments.
  due: moneySchema,
  // NONE: answers by phone. INVITED: invitation sent. ACTIVE: logs in to the portal.
  portalStatus: z.enum(portalStatuses),
  openPurchaseOrders: z.number(),
  totalPaid: moneySchema,
  productCount: z.number(),
});
export type TSupplier = z.infer<typeof supplierSchema>;

export const supplierDetailSchema = supplierSchema.extend({
  products: z.array(
    z.object({ id: z.string(), name: z.string(), sku: z.string(), buyingPrice: moneySchema }),
  ),
});
export type TSupplierDetail = z.infer<typeof supplierDetailSchema>;

// Values of the filters on the list. Sent to the server as query parameters.
export type TSupplierFilters = {
  query: string;
  // "all", "portal" (logs in) or "phone" (answers by phone).
  access: string;
  // "all", "owed" (we owe money) or "clear".
  owing: string;
};

export type TSupplierFormValues = {
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  leadTimeDays: number;
  paymentTermsDays: number;
};

// DM-17 and the `payment_method` enum of the contract. There is no cheque.
export const paymentMethods = ["CASH", "BKASH", "NAGAD", "BANK_TRANSFER"] as const;
export type TPaymentMethod = (typeof paymentMethods)[number];

export const paymentMethodLabels: Record<TPaymentMethod, string> = {
  CASH: "Cash",
  BKASH: "bKash",
  NAGAD: "Nagad",
  BANK_TRANSFER: "Bank transfer",
};

// Payments cannot be edited or deleted. A mistake is fixed with a reversal entry.
const paymentSchema = z.object({
  id: z.string(),
  purchaseOrder: z.object({ id: z.string(), poNumber: z.string() }).nullable(),
  amount: moneySchema,
  method: z.enum(paymentMethods),
  paidOn: z.string(),
  reference: z.string().nullable(),
  reversesPaymentId: z.string().nullable(),
  recordedBy: refSchema,
  createdAt: z.string(),
});
export type TSupplierPayment = z.infer<typeof paymentSchema>;

// What one payment form collects. `purchaseOrderId` waits for the purchasing change.
export type TSupplierPaymentValues = {
  amount: string;
  method: TPaymentMethod;
  paidOn: string;
  reference: string;
};

// A debit note lowers what the company owes, for pieces found bad after receiving.
const debitNoteSchema = z.object({
  id: z.string(),
  dnNumber: z.string(),
  quantity: z.number(),
  amount: moneySchema,
  reason: z.string(),
  product: z.object({ id: z.string(), name: z.string(), sku: z.string() }).nullable(),
  seenBySupplierAt: z.string().nullable(),
  createdAt: z.string(),
});
export type TSupplierDebitNote = z.infer<typeof debitNoteSchema>;

const receiptSchema = z.object({
  id: z.string(),
  grnNumber: z.string(),
  purchaseOrder: z.object({ id: z.string(), poNumber: z.string() }),
  receivedAt: z.string(),
  goodValue: moneySchema,
});
export type TSupplierReceipt = z.infer<typeof receiptSchema>;

// `GET /suppliers/{id}/payables`: due = openingDue + good value of receipts - debit notes - payments.
export const supplierPayablesSchema = z.object({
  supplier: refSchema,
  due: moneySchema,
  openingDue: moneySchema,
  receipts: z.array(receiptSchema),
  payments: z.array(paymentSchema),
  debitNotes: z.array(debitNoteSchema),
});
export type TSupplierPayables = z.infer<typeof supplierPayablesSchema>;
