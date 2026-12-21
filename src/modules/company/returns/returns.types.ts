import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

// Reasons of a shop return. The PRD list became an enum in the backend (F4).
export const returnReasons = [
  "DAMAGED",
  "NOT_ORDERED",
  "WRONG_PRODUCT",
  "EXPIRED",
  "OTHER",
] as const;
export type TReturnReason = (typeof returnReasons)[number];

export const returnReasonLabels: Record<TReturnReason, string> = {
  DAMAGED: "Damaged",
  NOT_ORDERED: "Not wanted",
  WRONG_PRODUCT: "Wrong product",
  EXPIRED: "Expired",
  OTHER: "Another reason",
};

export const dispositions = ["PUT_BACK", "DISPOSE", "RETURN_TO_SUPPLIER"] as const;
export type TDisposition = (typeof dispositions)[number];

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

export const returnItemSchema = z.object({
  id: z.string(),
  salesOrderItemId: z.string(),
  product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  quantity: z.number(),
  reason: z.enum(returnReasons),
  unitPrice: moneySchema,
  decision: z
    .object({
      id: z.string(),
      disposition: z.enum(dispositions),
      targetShelf: z.object({ id: z.string(), code: z.string() }).nullable(),
      decidedBy: refSchema.nullable(),
      decidedAt: z.string(),
    })
    .nullable(),
});
export type TReturnItem = z.infer<typeof returnItemSchema>;

export const returnSchema = z.object({
  id: z.string(),
  returnNumber: z.string(),
  shop: refSchema,
  salesOrder: z.object({ id: z.string(), soNumber: z.string() }),
  deliveryId: z.string().nullable(),
  warehouse: warehouseRefSchema,
  status: z.enum(["IN_QUARANTINE", "DECIDED"]),
  // BDT the shop is credited: it comes off the shop's due, or adds to its balance (F12).
  creditAmount: moneySchema,
  recordedBy: refSchema.nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  atDelivery: z.boolean(),
  items: z.array(returnItemSchema),
});
export type TReturn = z.infer<typeof returnSchema>;

// A row of `GET /quarantine`: stock waiting for a decision. The id is the stock balance id.
export const quarantineRowSchema = z.object({
  id: z.string(),
  warehouse: warehouseRefSchema,
  product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  quantity: z.number(),
  unitCost: moneySchema.nullish(),
  sourceType: z.string(),
  sourceId: z.string(),
  sourceNumber: z.string(),
  arrivedAt: z.string(),
});
export type TQuarantineRow = z.infer<typeof quarantineRowSchema>;

export type TReturnFilters = { status: string };

// Body of `POST /sales-orders/{id}/returns`.
export type TReturnFormValues = {
  salesOrderId: string;
  lines: { salesOrderItemId: string; batchId: string; quantity: number; reason: TReturnReason }[];
};

// Body of `POST /quarantine/{id}/decisions`.
export type TDecisionInput = {
  stockBalanceId: string;
  returnId: string;
  quantity: number;
  disposition: TDisposition;
  targetShelfId?: string;
  note?: string;
};
