import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Status names come from the PRD "Order statuses" table, in the backend's uppercase form.
export const salesOrderStatuses = [
  "PENDING",
  "CONFIRMED",
  "PICKING",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "PARTLY_DELIVERED",
  "DELIVERY_FAILED",
  "RETURNED",
  "CANCELLED",
] as const;
export type TSalesOrderStatus = (typeof salesOrderStatuses)[number];

// Three stored states; OVERDUE is derived from `isOverdue`.
export const paymentStatuses = ["UNPAID", "PARTLY_PAID", "PAID"] as const;
export type TPaymentStatus = (typeof paymentStatuses)[number];

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

export const salesOrderRowSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  shop: refSchema,
  warehouse: warehouseRefSchema,
  status: z.enum(salesOrderStatuses),
  enteredBy: refSchema,
  // Empty for a phone order a manager entered.
  salesRep: refSchema.nullable(),
  confirmedBy: refSchema.nullable(),
  confirmedAt: z.string().nullable(),
  creditOverrideReason: z.string().nullable(),
  subtotalAmount: moneySchema,
  discountType: z.string().nullable(),
  discountValue: z.string().nullable(),
  discountAmount: moneySchema,
  discountGivenBy: refSchema.nullable(),
  totalAmount: moneySchema,
  amountPaid: moneySchema,
  paymentStatus: z.enum(paymentStatuses),
  dueDate: z.string().nullable(),
  requestedDeliveryDate: z.string().nullable(),
  deliveredAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  isOverdue: z.boolean(),
  lineCount: z.number(),
  pieces: z.number(),
  area: z.string().nullish(),
  // Absent from a server that does not send the lines with the list yet.
  products: z
    .array(z.object({ id: z.string(), name: z.string(), sku: z.string(), quantity: z.number() }))
    .optional(),
});
export type TSalesOrderRow = z.infer<typeof salesOrderRowSchema>;

const reservationSchema = z.object({
  id: z.string(),
  shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  quantity: z.number(),
  pickedQuantity: z.number(),
  status: z.string(),
});

export const salesOrderItemSchema = z.object({
  id: z.string(),
  product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
  quantityOrdered: z.number(),
  unitSellingPrice: moneySchema,
  // Buying cost is hidden from staff and sales reps.
  unitBuyingCost: moneySchema.nullish(),
  quantityAccepted: z.number().nullable(),
  lineTotal: moneySchema,
  // Pieces that can still be sold now, and pieces the warehouse cannot cover.
  available: z.number(),
  quantityShort: z.number(),
  reservations: z.array(reservationSchema),
  // Pending only: what confirming now would hold.
  planned: z.array(reservationSchema.pick({ shelf: true, batch: true, quantity: true })).optional(),
});
export type TSalesOrderItem = z.infer<typeof salesOrderItemSchema>;

const shopDetailSchema = refSchema.extend({
  contactPerson: z.string().nullish(),
  phone: z.string().nullish(),
  email: z.string().nullish(),
  area: z.string().nullish(),
  address: z.string().nullish(),
  creditLimit: moneySchema,
  paymentTermsDays: z.number(),
  due: moneySchema,
  balance: moneySchema,
});

// The newest delivery attempt of the order, when there is one.
const deliverySummarySchema = z.object({
  id: z.string(),
  status: z.string(),
  attemptNo: z.number(),
});

export const salesOrderDetailSchema = salesOrderRowSchema.extend({
  shop: shopDetailSchema,
  deliveryAddress: z.string().nullable(),
  notes: z.string().nullable(),
  items: z.array(salesOrderItemSchema),
  delivery: deliverySummarySchema.nullable(),
  invoices: z.array(
    z.object({
      id: z.string(),
      invoiceNumber: z.string(),
      revisionNo: z.number(),
      isCurrent: z.boolean(),
    }),
  ),
  statusHistory: z.array(
    z.object({
      id: z.string(),
      fromStatus: z.string().nullable(),
      toStatus: z.string(),
      reason: z.string().nullable(),
      changedBy: refSchema.nullable(),
      createdAt: z.string(),
    }),
  ),
});
export type TSalesOrderDetail = z.infer<typeof salesOrderDetailSchema>;

// A row of `GET /deliveries?salesOrderId=`: one try to bring the order to the shop.
export const deliveryAttemptSchema = z.object({
  id: z.string(),
  attemptNo: z.number(),
  assignedTo: refSchema.nullable(),
  status: z.string(),
  dispatchedAt: z.string().nullable(),
  completedAt: z.string().nullable(),
  failureReason: z.string().nullable(),
  note: z.string().nullable(),
});
export type TDeliveryAttempt = z.infer<typeof deliveryAttemptSchema>;

// A row of `GET /products/lookup`.
export const productLookupSchema = z.object({
  id: z.string(),
  name: z.string(),
  sku: z.string(),
  barcode: z.string().nullish(),
  cartonSize: z.number(),
  sellingPrice: moneySchema,
  available: z.number(),
});
export type TProductLookup = z.infer<typeof productLookupSchema>;

// A shop as the order pages need it, from `GET /shops` and `GET /shops/{id}`.
export const orderShopSchema = z.object({
  id: z.string(),
  name: z.string(),
  contactPerson: z.string().nullable(),
  phone: z.string(),
  area: z.string().nullable(),
  address: z.string().nullable(),
  homeWarehouse: warehouseRefSchema.nullable(),
  creditLimit: moneySchema,
  due: moneySchema,
  isActive: z.boolean(),
});
export type TOrderShop = z.infer<typeof orderShopSchema>;

// Where one product stands, shelf by shelf: `GET /inventory/products/{productId}`.
export const productStockSchema = z.object({
  warehouses: z.array(
    z.object({
      warehouse: z.object({ id: z.string() }),
      locations: z.array(
        z.object({
          batch: z
            .object({
              id: z.string(),
              batchNumber: z.string(),
              expiryDate: z.string().nullable(),
            })
            .nullable(),
          shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
          onHand: z.number(),
          reserved: z.number(),
        }),
      ),
    }),
  ),
});
export type TProductStock = z.infer<typeof productStockSchema>;

export type TSalesOrderFilters = {
  query: string;
  // A warehouse id, or "all".
  warehouseId: string;
  // "all", "today" or "overdue".
  due: string;
  // A member id, "phone" or "all".
  rep: string;
  // A status, or "all".
  status: string;
};

// What one page of the sales order list asks for.
export type TOrderPageQuery = {
  search: string;
  warehouseId: string;
  status?: TSalesOrderStatus;
  overdue: boolean;
  page: number;
  limit: number;
};

// Body of `POST /sales-orders`. The price and the discount are for the owner and managers only.
export type TSalesOrderFormValues = {
  shopId: string;
  warehouseId: string;
  requestedDeliveryDate?: string;
  discountType?: "PERCENT" | "AMOUNT";
  discountValue?: string;
  lines: { productId: string; quantityOrdered: number; unitSellingPrice?: string }[];
};
