import { z } from "zod";
import { movementSchema } from "@/modules/company/inventory/inventory.types";
import { refSchema } from "@/types/api/common";

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });
const productRefSchema = z.object({ id: z.string(), name: z.string(), sku: z.string() });

export const batchStatuses = ["ACTIVE", "BLOCKED", "EXPIRED"] as const;

const stockSchema = z.object({
  onHand: z.number(),
  reserved: z.number(),
  available: z.number(),
  quarantined: z.number(),
});

// One row of `GET /batches`, and the `batch` of the journey. The first receipt is a bare id in the
// list and an `{id, grnNumber}` ref in the journey, so both are accepted.
export const batchSchema = z.object({
  id: z.string(),
  product: productRefSchema,
  batchNumber: z.string(),
  expiryDate: z.string().nullable(),
  supplier: refSchema.nullable(),
  firstGoodsReceiptId: z.string().nullish(),
  firstGoodsReceipt: z.object({ id: z.string(), grnNumber: z.string() }).nullish(),
  status: z.enum(batchStatuses),
  blockedAt: z.string().nullable(),
  blockedBy: refSchema.nullable(),
  blockReason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  isExpired: z.boolean(),
  isExpiringSoon: z.boolean(),
  stock: stockSchema,
});
export type TBatch = z.infer<typeof batchSchema>;

const locationSchema = z.object({
  warehouse: warehouseRefSchema,
  stockBalanceId: z.string(),
  shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
  onHand: z.number(),
  reserved: z.number(),
});

// A shop that received the batch. `quantityKept` is what is still with the shop after returns.
export const recipientSchema = z.object({
  shop: z.object({
    id: z.string(),
    name: z.string(),
    phone: z.string().nullable(),
    email: z.string().nullable(),
  }),
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  quantitySent: z.number(),
  quantityReturned: z.number(),
  quantityKept: z.number(),
});
export type TRecipient = z.infer<typeof recipientSchema>;

const statusChangeSchema = z.object({
  id: z.string(),
  fromStatus: z.string(),
  toStatus: z.string(),
  reason: z.string().nullable(),
  changedBy: refSchema.nullable(),
  releasedReservationCount: z.number(),
  createdAt: z.string(),
});

// `GET /batches/{id}/journey`: everything the batch page shows.
export const batchJourneySchema = z.object({
  batch: batchSchema,
  statusHistory: z.array(statusChangeSchema),
  movements: z.array(movementSchema),
  locations: z.array(locationSchema),
  recipients: z.array(recipientSchema),
});
export type TBatchJourney = z.infer<typeof batchJourneySchema>;

// `POST /batches/{id}/block`: orders that could not get another batch.
export const batchBlockResultSchema = z.object({
  batch: batchSchema,
  shortOrders: z.array(
    z.object({
      id: z.string(),
      soNumber: z.string(),
      shop: refSchema,
      lines: z.array(
        z.object({
          product: productRefSchema,
          quantityOrdered: z.number(),
          quantityShort: z.number(),
        }),
      ),
    }),
  ),
});
export type TBatchBlockResult = z.infer<typeof batchBlockResultSchema>;

// `POST /batches/{id}/recalls`: who got the email and whom the manager must call.
export const recallResultSchema = z.object({
  emailed: z.array(
    z.object({ id: z.string(), name: z.string(), phone: z.string().nullable() }).loose(),
  ),
  callByPhone: z.array(
    z.object({ id: z.string(), name: z.string(), phone: z.string().nullable() }).loose(),
  ),
});
export type TRecallResult = z.infer<typeof recallResultSchema>;

export type TBatchFilters = {
  query: string;
  // A status, or "all".
  status: string;
  // "all", "soon" (expiring soon) or "expired".
  expiry: string;
};
