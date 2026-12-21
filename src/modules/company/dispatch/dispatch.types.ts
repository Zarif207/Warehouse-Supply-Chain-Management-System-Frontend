import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Delivery statuses of the backend. The old demo `quarantine` status is now a FAILED delivery with
// `failureOutcome: RETURNED_TO_QUARANTINE`.
export const deliveryStatuses = [
  "ASSIGNED",
  "OUT",
  "DELIVERED",
  "PARTLY_DELIVERED",
  "FAILED",
] as const;
export type TDeliveryStatus = (typeof deliveryStatuses)[number];

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

// One delivery attempt of a sales order. There is no field with the delivery code: the backend
// sends it to the shop only, and `reissue-code` returns a new one once (DM-45).
export const deliverySchema = z.object({
  id: z.string(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  attemptNo: z.number(),
  assignedTo: refSchema.nullable(),
  status: z.enum(deliveryStatuses),
  trackingToken: z.string(),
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
  // The order status after this delivery. A failed attempt keeps the order status (Q20).
  orderStatus: z.string(),
  pieces: z.number(),
  totalAmount: moneySchema,
  codeTriesLeft: z.number(),
});
export type TDelivery = z.infer<typeof deliverySchema>;

export const returnReasons = [
  "DAMAGED",
  "WRONG_PRODUCT",
  "EXPIRED",
  "NOT_ORDERED",
  "OTHER",
] as const;
export type TReturnReason = (typeof returnReasons)[number];

export const failureReasons = ["SHOP_CLOSED", "NOBODY_TO_RECEIVE", "REFUSED", "OTHER"] as const;
export type TFailureReason = (typeof failureReasons)[number];

export type TDeliveryFilters = {
  // A delivery status, or "all".
  status: string;
  query: string;
};

// Body of `POST /deliveries/{id}/complete`.
export type TCompleteDeliveryValues = {
  code: string;
  lines: { salesOrderItemId: string; quantityAccepted: number; returnReason?: TReturnReason }[];
  payment?: { amount: string; method: string; reference: string | null };
};
