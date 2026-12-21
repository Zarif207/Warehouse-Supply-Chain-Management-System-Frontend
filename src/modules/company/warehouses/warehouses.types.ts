import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Shape of `GET /warehouses` and `GET /warehouses/{id}`, from `mock-data/api/warehouses*.json`.
export const warehouseSchema = z.object({
  id: z.string(),
  name: z.string(),
  // Short unique code, for example "DHK".
  code: z.string(),
  city: z.string(),
  address: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  managers: z.array(refSchema),
  shelvesTotal: z.number(),
  shelvesUsed: z.number(),
  // BDT value of the good stock held here.
  stockValue: moneySchema,
});
export type TWarehouse = z.infer<typeof warehouseSchema>;

// The four shelf states of the PRD warehouse map. Every state also has a text label in the UI.
export const shelfStates = ["EMPTY", "IN_USE", "EXPIRING", "BLOCKED"] as const;
export type TShelfState = (typeof shelfStates)[number];

// `type` is SHELF for normal shelves; special locations are RECEIVING and QUARANTINE.
const shelfSchema = z.object({
  id: z.string(),
  code: z.string(),
  type: z.string(),
  isActive: z.boolean(),
  lastCountedAt: z.string().nullable(),
  state: z.enum(shelfStates),
  pieces: z.number(),
});
export type TShelf = z.infer<typeof shelfSchema>;

const rackSchema = z.object({
  id: z.string(),
  code: z.string(),
  gridX: z.number(),
  gridY: z.number(),
  shelves: z.array(shelfSchema),
});
export type TRack = z.infer<typeof rackSchema>;

const zoneSchema = z.object({
  id: z.string(),
  name: z.string(),
  sortOrder: z.number(),
  racks: z.array(rackSchema),
});
export type TZone = z.infer<typeof zoneSchema>;

// `GET /warehouses/{id}/map`
export const warehouseMapSchema = z.object({
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  zones: z.array(zoneSchema),
  // The receiving dock and the quarantine area: not in any rack.
  specialLocations: z.array(shelfSchema),
});
export type TWarehouseMap = z.infer<typeof warehouseMapSchema>;

// `GET /shelves/{id}`: one shelf with everything stored on it.
export const shelfDetailSchema = shelfSchema.extend({
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  contents: z.array(
    z.object({
      stockBalanceId: z.string(),
      product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
      batch: z
        .object({
          id: z.string(),
          batchNumber: z.string(),
          expiryDate: z.string().nullable(),
          status: z.string(),
        })
        .nullable(),
      onHand: z.number(),
      reserved: z.number(),
    }),
  ),
});
export type TShelfDetail = z.infer<typeof shelfDetailSchema>;

export type TWarehouseFormValues = {
  name: string;
  code: string;
  city: string;
  address: string;
};
