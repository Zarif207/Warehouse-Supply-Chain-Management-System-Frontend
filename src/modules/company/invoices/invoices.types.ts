import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// One row of `GET /invoices`. The invoice is made when the order is packed and keeps its own copy
// of names and prices. A return makes a new revision with the same number (`revisionNo`), and only
// one revision is current.
export const invoiceRowSchema = z.object({
  id: z.string(),
  invoiceNumber: z.string(),
  revisionNo: z.number(),
  isCurrent: z.boolean(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  revisionReason: z.string().nullable(),
  shopName: z.string(),
  totalAmount: moneySchema,
  createdAt: z.string(),
  lineCount: z.number(),
});
export type TInvoiceRow = z.infer<typeof invoiceRowSchema>;

export const invoiceItemSchema = z.object({
  id: z.string(),
  productName: z.string(),
  sku: z.string(),
  batchNumbers: z.string().nullable(),
  quantity: z.number(),
  unitPrice: moneySchema,
  lineTotal: moneySchema,
  // For example "2 returned at delivery", on a revised invoice.
  returnNote: z.string().nullable(),
});

// `GET /invoices/{id}`: the paper.
export const invoiceDetailSchema = invoiceRowSchema.extend({
  shopPhone: z.string().nullable(),
  shopAddress: z.string().nullable(),
  companyName: z.string(),
  companyAddress: z.string().nullable(),
  companyPhone: z.string().nullable(),
  companyEmail: z.string().nullable(),
  subtotalAmount: moneySchema,
  discountAmount: moneySchema,
  paidAmount: moneySchema,
  previousDueAmount: moneySchema,
  dueAmount: moneySchema,
  paymentTermsDays: z.number(),
  enteredBy: refSchema.nullable(),
  confirmedBy: refSchema.nullable(),
  deliveredBy: refSchema.nullable(),
  items: z.array(invoiceItemSchema),
});
export type TInvoiceDetail = z.infer<typeof invoiceDetailSchema>;

// The part of `GET /sales-orders/{id}` that says where the money of an invoice stands today.
export const orderMoneySchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  status: z.string(),
  paymentStatus: z.enum(["UNPAID", "PARTLY_PAID", "PAID"]),
  totalAmount: moneySchema,
  amountPaid: moneySchema,
  dueDate: z.string().nullable(),
  isOverdue: z.boolean(),
  shop: z.object({ id: z.string(), name: z.string(), contactPerson: z.string().nullable() }),
  invoices: z.array(z.object({ id: z.string(), revisionNo: z.number(), isCurrent: z.boolean() })),
  statusHistory: z.array(
    z.object({ toStatus: z.string(), changedBy: refSchema.nullable(), createdAt: z.string() }),
  ),
});
export type TOrderMoney = z.infer<typeof orderMoneySchema>;

export const paymentMethods = ["CASH", "BKASH", "NAGAD", "BANK_TRANSFER"] as const;
export type TPaymentMethod = (typeof paymentMethods)[number];

const allocationSchema = z.object({
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  amount: moneySchema,
});

const paymentSchema = z.object({
  id: z.string(),
  amount: moneySchema,
  method: z.enum(paymentMethods),
  paidOn: z.string(),
  reference: z.string().nullable(),
  deliveryId: z.string().nullable(),
  receivedBy: refSchema,
  collectionStatus: z.enum(["WITH_COLLECTOR", "HANDED_IN"]),
  handedInConfirmedBy: refSchema.nullable(),
  handedInAt: z.string().nullable(),
  // A correction is a new payment that points at the one it takes back.
  reversesPaymentId: z.string().nullable(),
  createdAt: z.string(),
  allocations: z.array(allocationSchema),
});
export type TShopPayment = z.infer<typeof paymentSchema>;

const billSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  deliveredAt: z.string().nullable(),
  dueDate: z.string().nullable(),
  totalAmount: moneySchema,
  amountPaid: moneySchema,
  paymentStatus: z.enum(["UNPAID", "PARTLY_PAID", "PAID"]),
  isOverdue: z.boolean(),
  createdAt: z.string(),
});
export type TShopBill = z.infer<typeof billSchema>;

// `GET /shops/{id}/payments`: what one shop bought, paid and still owes.
export const shopAccountSchema = z.object({
  shop: z.object({
    id: z.string(),
    name: z.string(),
    creditLimit: moneySchema,
    paymentTermsDays: z.number(),
  }),
  due: moneySchema,
  // Money paid in advance, kept for the next order.
  balance: moneySchema,
  // Due from before the shop used StockFlow.
  openingDue: moneySchema,
  bills: z.array(billSchema),
  payments: z.array(paymentSchema),
});
export type TShopAccount = z.infer<typeof shopAccountSchema>;

// The part of `GET /shops/{id}` that says who to call and who serves the shop.
export const shopContactSchema = z.object({
  contactPerson: z.string().nullable(),
  phone: z.string(),
  assignedSr: z.object({ id: z.string() }).nullable(),
});
export type TShopContact = z.infer<typeof shopContactSchema>;

export type TPaymentBody = {
  amount: string;
  method: TPaymentMethod;
  paidOn: string;
  reference?: string;
  salesOrderId?: string;
};

export const paymentResultSchema = paymentSchema.extend({
  shop: z.object({ id: z.string(), name: z.string() }),
});
export type TPaymentResult = z.infer<typeof paymentResultSchema>;
