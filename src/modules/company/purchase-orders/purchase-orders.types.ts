import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Status names come from the PRD "Order statuses" table, in the backend's uppercase form.
export const purchaseOrderStatuses = [
  "DRAFT",
  "WAITING_FOR_APPROVAL",
  "APPROVED",
  "ACCEPTED",
  "DECLINED",
  "PARTLY_RECEIVED",
  "RECEIVED",
  "CLOSED",
  "CANCELLED",
] as const;
export type TPurchaseOrderStatus = (typeof purchaseOrderStatuses)[number];

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });
const productRefSchema = z.object({ id: z.string(), name: z.string(), sku: z.string() });
const shelfRefSchema = z.object({ id: z.string(), code: z.string(), type: z.string() });

// One row of `GET /purchase-orders`.
export const purchaseOrderRowSchema = z.object({
  id: z.string(),
  poNumber: z.string(),
  supplier: refSchema,
  warehouse: warehouseRefSchema,
  status: z.enum(purchaseOrderStatuses),
  source: z.string(),
  totalAmount: moneySchema,
  // F7: the date the company asked for. The supplier's own answer is `promisedDeliveryDate`.
  requestedDeliveryDate: z.string().nullable(),
  promisedDeliveryDate: z.string().nullable(),
  acceptedVia: z.string().nullable(),
  responseRecordedBy: refSchema.nullable(),
  declineReason: z.string().nullable(),
  // Null when the system made the order, for example from imported data.
  createdBy: refSchema.nullable(),
  approvedBy: refSchema.nullable(),
  approvedAt: z.string().nullable(),
  sentAt: z.string().nullable(),
  respondedAt: z.string().nullable(),
  closedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  lineCount: z.number(),
  piecesOrdered: z.number(),
  paidAmount: moneySchema,
  // Days past the promised or requested date while goods are still missing.
  lateDays: z.number(),
});
export type TPurchaseOrderRow = z.infer<typeof purchaseOrderRowSchema>;

export const purchaseOrderItemSchema = z.object({
  id: z.string(),
  product: productRefSchema,
  quantityOrdered: z.number(),
  unitBuyingPrice: moneySchema,
  quantityGood: z.number(),
  quantityDamaged: z.number(),
  quantityOutstanding: z.number(),
  lineTotal: moneySchema,
});
export type TPurchaseOrderItem = z.infer<typeof purchaseOrderItemSchema>;

const receiptItemSchema = z.object({
  id: z.string(),
  purchaseOrderItemId: z.string(),
  product: productRefSchema,
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  quantityArrived: z.number(),
  quantityGood: z.number(),
  quantityDamaged: z.number(),
  putawayShelf: shelfRefSchema.nullable(),
});

// A goods receipt (GRN). Shown on the order and on the receiving screen.
export const receiptSchema = z.object({
  id: z.string(),
  grnNumber: z.string(),
  purchaseOrder: z.object({ id: z.string(), poNumber: z.string() }),
  warehouse: warehouseRefSchema,
  receivedBy: refSchema,
  receivedAt: z.string(),
  damageNote: z.string().nullable(),
  checklist: z.object({
    packagingIntact: z.boolean(),
    labelsMatch: z.boolean(),
    expiryOk: z.boolean(),
    sealOk: z.boolean(),
  }),
  createdAt: z.string(),
  updatedAt: z.string(),
  items: z.array(receiptItemSchema),
});
export type TReceipt = z.infer<typeof receiptSchema>;

const statusHistorySchema = z.object({
  id: z.string(),
  fromStatus: z.enum(purchaseOrderStatuses).nullable(),
  toStatus: z.enum(purchaseOrderStatuses),
  reason: z.string().nullable(),
  changedBy: refSchema.nullable(),
  // Set when the supplier answered from the portal.
  changedBySupplierAccountId: z.string().nullable(),
  createdAt: z.string(),
});
export type TStatusHistory = z.infer<typeof statusHistorySchema>;

// One row of `GET /products/lookup`: what stands free in a warehouse.
export const productLookupSchema = z.object({
  id: z.string(),
  name: z.string(),
  sku: z.string(),
  cartonSize: z.number(),
  available: z.number(),
});
export type TProductLookup = z.infer<typeof productLookupSchema>;

// `GET /purchase-orders/{id}`.
export const purchaseOrderDetailSchema = purchaseOrderRowSchema.extend({
  supplier: refSchema.extend({
    email: z.string().nullish(),
    phone: z.string().nullish(),
    usesPortal: z.boolean().optional(),
  }),
  notes: z.string().nullable(),
  supplierNote: z.string().nullable(),
  items: z.array(purchaseOrderItemSchema),
  receipts: z.array(receiptSchema),
  statusHistory: z.array(statusHistorySchema),
});
export type TPurchaseOrderDetail = z.infer<typeof purchaseOrderDetailSchema>;

// One row of `GET /reorder-suggestions`: what the backend suggests ordering for one product.
export const reorderSuggestionSchema = z.object({
  product: productRefSchema,
  warehouse: warehouseRefSchema,
  supplier: refSchema.nullable(),
  leadTimeDays: z.number(),
  averageDailySales: z.number(),
  available: z.number(),
  onOrder: z.number(),
  daysLeft: z.number().nullable(),
  hasEnoughData: z.boolean(),
  orderNow: z.boolean(),
  cartonSize: z.number(),
  suggestedQuantity: z.number(),
});
export type TReorderSuggestion = z.infer<typeof reorderSuggestionSchema>;

export type TOrderSort = "newest" | "oldest" | "largest" | "wanted";

// What one question to `GET /purchase-orders` asks for.
export type TOrderQuery = {
  status?: TPurchaseOrderStatus;
  search: string;
  supplierId: string;
  sort: TOrderSort;
  page: number;
  limit: number;
};

// Body of `POST /purchase-orders` and `PATCH /purchase-orders/{id}`.
export type TPurchaseOrderFormValues = {
  supplierId: string;
  warehouseId: string;
  // Left out when the company asks for no day.
  requestedDeliveryDate?: string;
  notes: string | null;
  lines: { productId: string; quantityOrdered: number; unitBuyingPrice: string }[];
};

// Body of `POST /purchase-orders/{id}/phone-response` (F8).
export type TPhoneResponse =
  { accepted: true; promisedDeliveryDate: string } | { accepted: false; reason: string };
