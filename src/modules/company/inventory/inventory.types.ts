import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });
const productRefSchema = z.object({ id: z.string(), name: z.string(), sku: z.string() });

// One row of `GET /inventory`: one product in one warehouse.
export const inventoryRowSchema = z.object({
  product: productRefSchema,
  warehouse: warehouseRefSchema,
  onHand: z.number(),
  reserved: z.number(),
  // PRD: available = on hand - reserved (quarantine is already outside on hand).
  available: z.number(),
  quarantined: z.number(),
  nextExpiryDate: z.string().nullable(),
  isExpiringSoon: z.boolean(),
  isLow: z.boolean(),
});
export type TInventoryRow = z.infer<typeof inventoryRowSchema>;

export type TInventoryFilters = {
  query: string;
  // Warehouse id, or "all".
  warehouseId: string;
  // Only rows that are low, expiring soon or out.
  attention: boolean;
};

export const batchStatuses = ["ACTIVE", "BLOCKED", "EXPIRED"] as const;

// One place where pieces of one product sit: a shelf and (for tracked products) a batch.
const locationSchema = z.object({
  stockBalanceId: z.string(),
  product: productRefSchema,
  batch: z
    .object({
      id: z.string(),
      batchNumber: z.string(),
      expiryDate: z.string().nullable(),
      status: z.string(),
    })
    .nullable(),
  shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
  onHand: z.number(),
  reserved: z.number(),
});
export type TStockLocation = z.infer<typeof locationSchema>;

// `GET /inventory/products/{id}`: the stock of one product in every warehouse, shelf by shelf.
export const inventoryProductSchema = z.object({
  product: productRefSchema,
  warehouses: z.array(
    z.object({
      warehouse: warehouseRefSchema,
      onHand: z.number(),
      reserved: z.number(),
      available: z.number(),
      quarantined: z.number(),
      locations: z.array(locationSchema),
    }),
  ),
});
export type TInventoryProduct = z.infer<typeof inventoryProductSchema>;

// The 12 `movement_type` values of the backend. `reserved` is not one of them: reservations are
// shown in their own block, never as ledger rows (F19, DM-28).
export const movementTypes = [
  "OPENING",
  "RECEIVE",
  "PUTAWAY",
  "RELOCATE",
  "DISPATCH",
  "RETURN_IN",
  "PUT_BACK",
  "DISPOSE",
  "RETURN_TO_SUPPLIER",
  "TRANSFER_OUT",
  "TRANSFER_IN",
  "COUNT_ADJUSTMENT",
] as const;
export type TMovementType = (typeof movementTypes)[number];

export const movementSchema = z.object({
  id: z.string(),
  warehouse: warehouseRefSchema,
  shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
  product: productRefSchema,
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  movementType: z.enum(movementTypes),
  // Positive adds pieces, negative removes them.
  quantityDelta: z.number(),
  unitCost: moneySchema.nullish(),
  movementGroupId: z.string().nullable(),
  referenceType: z.string().nullable(),
  referenceId: z.string().nullable(),
  reason: z.string().nullable(),
  createdBy: refSchema.nullable(),
  createdAt: z.string(),
  referenceNumber: z.string().nullable(),
});
export type TMovement = z.infer<typeof movementSchema>;

export type TMovementFilters = {
  query: string;
  warehouseId: string;
  // A movement type, or "all".
  type: string;
  productId?: string;
};
