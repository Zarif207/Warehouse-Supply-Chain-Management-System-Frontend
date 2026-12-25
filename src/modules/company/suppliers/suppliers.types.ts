import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

export const portalStatuses = ["NONE", "INVITED", "ACTIVE"] as const;

// One row of `GET /suppliers`.
export const supplierSchema = z.object({
  id: z.string(),
  name: z.string(),
  contactPerson: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  address: z.string().nullable(),
  city: z.string().nullable(),
  // Days the supplier needs to deliver; the reorder planner uses it.
  leadTimeDays: z.number(),
  paymentTermsDays: z.number().nullable(),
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

// `GET /suppliers/{id}`.
export const supplierDetailSchema = supplierSchema.extend({
  products: z.array(
    z.object({ id: z.string(), name: z.string(), sku: z.string(), buyingPrice: moneySchema }),
  ),
});
export type TSupplierDetail = z.infer<typeof supplierDetailSchema>;

// The answer of `POST /suppliers/{id}/invitations`. The link is shown only here.
export const supplierInvitationSchema = z.object({
  id: z.string(),
  status: z.string(),
  email: z.string(),
  expiresAt: z.string(),
  inviteUrl: z.string(),
});
export type TSupplierInvitation = z.infer<typeof supplierInvitationSchema>;

// Values of the filters on the list. Sent to the server as query parameters.
export type TSupplierFilters = {
  query: string;
  // "all", "portal" (logs in) or "phone" (answers by phone).
  access: string;
  // "all", "owed" (we owe money) or "clear".
  owing: string;
};

// The fields of "New supplier", as typed.
export type TSupplierFormValues = {
  name: string;
  phone: string;
  contactPerson: string;
  city: string;
  address: string;
  email: string;
  leadTimeDays: string;
  paymentTermsDays: string;
};

export const invitationValidDays = 7;

// The payment records below are read by the supplier portal; the company screens for them wait for
// the payments API.
export const paymentMethods = ["CASH", "BKASH", "NAGAD", "BANK_TRANSFER"] as const;
export type TPaymentMethod = (typeof paymentMethods)[number];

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

export const supplierPayablesSchema = z.object({
  supplier: refSchema,
  due: moneySchema,
  openingDue: moneySchema,
  receipts: z.array(receiptSchema),
  payments: z.array(paymentSchema),
  debitNotes: z.array(debitNoteSchema),
});
export type TSupplierPayables = z.infer<typeof supplierPayablesSchema>;
