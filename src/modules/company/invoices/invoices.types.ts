import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// One row of `GET /invoices` (a list endpoint the backend still has to add) and the header of
// `GET /invoices/{id}`. Version 1 is made when the order is packed. A return at delivery makes
// version 2 with the same number, and version 1 is kept (`revisionNo`, `isCurrent`).
export const invoiceRowSchema = z.object({
  id: z.string(),
  invoiceNumber: z.string(),
  revisionNo: z.number(),
  isCurrent: z.boolean(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  revisionReason: z.string().nullable(),
  shopName: z.string(),
  shopPhone: z.string().nullish(),
  shopAddress: z.string().nullish(),
  companyName: z.string(),
  companyAddress: z.string().nullish(),
  companyPhone: z.string().nullish(),
  companyEmail: z.string().nullish(),
  subtotalAmount: moneySchema,
  discountAmount: moneySchema,
  totalAmount: moneySchema,
  paidAmount: moneySchema,
  previousDueAmount: moneySchema,
  paymentTermsDays: z.number(),
  createdAt: z.string(),
  dueAmount: moneySchema,
  enteredBy: refSchema.nullable(),
  confirmedBy: refSchema.nullable(),
  deliveredBy: refSchema.nullable(),
  lineCount: z.number().optional(),
});
export type TInvoiceRow = z.infer<typeof invoiceRowSchema>;

export const invoiceItemSchema = z.object({
  id: z.string(),
  product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
  productName: z.string(),
  sku: z.string(),
  cartonLabel: z.string().nullish(),
  batchNumbers: z.string().nullish(),
  quantity: z.number(),
  unitPrice: moneySchema,
  lineTotal: moneySchema,
  // For example "2 returned at delivery · damaged", shown under the product on a revised invoice.
  returnNote: z.string().nullish(),
});

export const invoiceDetailSchema = invoiceRowSchema.extend({
  items: z.array(invoiceItemSchema),
});
export type TInvoiceDetail = z.infer<typeof invoiceDetailSchema>;

// `GET /sales-orders/{id}/invoices`: every version of the invoice of one order.
export const invoiceRevisionSchema = z.object({
  id: z.string(),
  invoiceNumber: z.string(),
  revisionNo: z.number(),
  isCurrent: z.boolean(),
  revisionReason: z.string().nullable(),
  totalAmount: moneySchema,
  createdAt: z.string(),
});
export type TInvoiceRevision = z.infer<typeof invoiceRevisionSchema>;

export type TInvoiceFilters = { query: string };
