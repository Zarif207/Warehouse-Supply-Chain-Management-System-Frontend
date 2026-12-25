import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Delivery statuses of the backend.
export const deliveryStatuses = [
  "ASSIGNED",
  "OUT",
  "DELIVERED",
  "PARTLY_DELIVERED",
  "FAILED",
] as const;
export type TDeliveryStatus = (typeof deliveryStatuses)[number];

export const failureReasons = [
  "SHOP_CLOSED",
  "SHOP_REFUSED",
  "WRONG_ADDRESS",
  "NO_PAYMENT",
  "OTHER",
] as const;
export type TFailureReason = (typeof failureReasons)[number];

export const paymentMethods = ["CASH", "BKASH", "NAGAD", "BANK_TRANSFER"] as const;
export type TPaymentMethod = (typeof paymentMethods)[number];

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

// One delivery attempt of a sales order. `assignedTo.id` is a member id.
export const deliverySchema = z.object({
  id: z.string(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  attemptNo: z.number(),
  assignedTo: refSchema.nullable(),
  status: z.enum(deliveryStatuses),
  trackingToken: z.string().nullable(),
  codeSentAt: z.string().nullable(),
  wrongCodeCount: z.number(),
  dispatchedAt: z.string().nullable(),
  completedAt: z.string().nullable(),
  failureReason: z.string().nullable(),
  failureOutcome: z.string().nullable(),
  overrideBy: refSchema.nullable(),
  note: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  shop: z.object({
    id: z.string(),
    name: z.string(),
    phone: z.string().nullish(),
    email: z.string().nullish(),
    address: z.string().nullish(),
    area: z.string().nullish(),
  }),
  warehouse: warehouseRefSchema,
  // The order status after this delivery.
  orderStatus: z.string(),
  pieces: z.number(),
  totalAmount: moneySchema,
  codeTriesLeft: z.number(),
});
export type TDelivery = z.infer<typeof deliverySchema>;

// The rows of `GET /sales-orders` that wait for a delivery or are being picked.
export const dispatchOrderSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  shop: z.object({ id: z.string(), name: z.string() }),
  warehouse: warehouseRefSchema,
  area: z.string().nullable(),
  pieces: z.number(),
  totalAmount: moneySchema,
});
export type TDispatchOrder = z.infer<typeof dispatchOrderSchema>;

// The parts of `GET /sales-orders/{id}` that a delivery shows.
export const deliveryOrderSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  status: z.string(),
  warehouse: warehouseRefSchema,
  area: z.string().nullable(),
  pieces: z.number(),
  requestedDeliveryDate: z.string().nullable(),
  discountAmount: moneySchema,
  totalAmount: moneySchema,
  amountPaid: moneySchema,
  deliveryAddress: z.string().nullable(),
  shop: z.object({
    name: z.string(),
    contactPerson: z.string().nullable(),
    area: z.string().nullable(),
    address: z.string().nullable(),
    paymentTermsDays: z.number(),
  }),
  items: z.array(
    z.object({
      id: z.string(),
      product: z.object({ name: z.string() }),
      quantityOrdered: z.number(),
      unitSellingPrice: moneySchema,
      lineTotal: moneySchema,
    }),
  ),
  invoices: z.array(
    z.object({ id: z.string(), invoiceNumber: z.string(), isCurrent: z.boolean() }),
  ),
});
export type TDeliveryOrder = z.infer<typeof deliveryOrderSchema>;

export const deliveryPersonSchema = z.object({
  id: z.string(),
  name: z.string(),
  warehouses: z.array(z.object({ id: z.string() })),
});
export type TDeliveryPerson = z.infer<typeof deliveryPersonSchema>;

// Body of `POST /deliveries/{id}/complete`.
export type TCompleteInput = {
  deliveryId: string;
  payment?: { amount: string; method: TPaymentMethod; reference?: string };
  // The same key is sent again when the same delivery is submitted again.
  idempotencyKey: string;
};

export type TFailInput = { deliveryId: string; reason: TFailureReason; note?: string };
