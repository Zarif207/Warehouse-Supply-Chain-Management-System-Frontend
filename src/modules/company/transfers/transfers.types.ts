import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Status names come from the PRD "Transfer" table, in the backend's uppercase form.
export const transferStatuses = [
  "DRAFT",
  "IN_TRANSIT",
  "RECEIVED",
  "RECEIVED_WITH_DIFFERENCE",
  "CANCELLED",
] as const;
export type TTransferStatus = (typeof transferStatuses)[number];

export const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });
const productRefSchema = z.object({ id: z.string(), name: z.string(), sku: z.string() });
const batchRefSchema = z.object({
  id: z.string(),
  batchNumber: z.string(),
  expiryDate: z.string().nullable(),
});

export const transferItemSchema = z.object({
  id: z.string(),
  product: productRefSchema,
  batch: batchRefSchema.nullable(),
  fromShelf: z.object({ id: z.string(), code: z.string(), type: z.string() }).nullable(),
  // Pieces that leave the first warehouse.
  quantitySent: z.number(),
  // Counted at the second warehouse. Null until the transfer is received. Missing is what is left
  // of the pieces sent after good and damaged.
  quantityReceivedGood: z.number().nullable(),
  quantityReceivedDamaged: z.number().nullable(),
  quantityMissing: z.number().nullable(),
  // BDT per piece, as a decimal string.
  unitCost: moneySchema,
});
export type TTransferItem = z.infer<typeof transferItemSchema>;

// One row of `GET /transfers`. The list already carries the items, so the screen needs no second
// read for the selected transfer.
export const transferSchema = z.object({
  id: z.string(),
  transferNumber: z.string(),
  fromWarehouse: warehouseRefSchema,
  toWarehouse: warehouseRefSchema,
  status: z.enum(transferStatuses),
  // `SUGGESTION` is a draft the system proposed because a batch will not sell before it expires.
  source: z.enum(["MANUAL", "SUGGESTION"]),
  createdBy: refSchema,
  sentBy: refSchema.nullable(),
  receivedBy: refSchema.nullable(),
  sentAt: z.string().nullable(),
  receivedAt: z.string().nullable(),
  differenceValue: moneySchema,
  createdAt: z.string(),
  updatedAt: z.string(),
  items: z.array(transferItemSchema),
});
export type TTransfer = z.infer<typeof transferSchema>;

export type TTransferDestination = z.infer<typeof warehouseRefSchema>;

// One row of `GET /transfers/suggestions`: a batch that sells faster in another warehouse.
export const transferSuggestionSchema = z.object({
  product: productRefSchema,
  batch: batchRefSchema,
  fromWarehouse: warehouseRefSchema,
  toWarehouse: warehouseRefSchema,
  available: z.number(),
  dailySalesFrom: z.number(),
  dailySalesTo: z.number(),
  suggestedQuantity: z.number(),
});
export type TTransferSuggestion = z.infer<typeof transferSuggestionSchema>;

export type TTransferFormValues = {
  fromWarehouseId: string;
  toWarehouseId: string;
  // Set when the draft comes from a suggestion.
  source?: "SUGGESTION";
  lines: { productId: string; batchId: string; quantitySent: number }[];
};

export type TReceiveInput = {
  lines: { transferItemId: string; quantityGood: number; quantityDamaged: number }[];
};

// What staff count at the second warehouse for one item. Numbers stay strings until checked.
export type TReceiveDraft = {
  good: string;
  damaged: string;
};
