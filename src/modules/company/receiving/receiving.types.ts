import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";
import { purchaseOrderStatuses } from "@/modules/company/purchase-orders/purchase-orders.types";

const shelfRefSchema = z.object({ id: z.string(), code: z.string(), type: z.string() });

export const receivingLineSchema = z.object({
  purchaseOrderItemId: z.string(),
  product: z.object({
    id: z.string(),
    name: z.string(),
    sku: z.string(),
    barcode: z.string().nullish(),
    // Products with batch tracking need a batch number and an expiry date.
    tracksBatch: z.boolean(),
    cartonSize: z.number(),
  }),
  // Pieces the order still expects. Good and damaged pieces both count against it.
  quantityOutstanding: z.number(),
  unitBuyingPrice: moneySchema,
  // Where the good pieces are put away next. Staff confirm it on the putaway page.
  suggestedShelf: shelfRefSchema.nullable(),
});
export type TReceivingLine = z.infer<typeof receivingLineSchema>;

// One row of `GET /receiving`: an accepted or partly received order waiting for goods.
export const arrivalSchema = z.object({
  purchaseOrder: z.object({ id: z.string(), poNumber: z.string() }),
  supplier: refSchema,
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  status: z.enum(purchaseOrderStatuses),
  promisedDeliveryDate: z.string().nullable(),
  lateDays: z.number(),
  lines: z.array(receivingLineSchema),
});
export type TArrival = z.infer<typeof arrivalSchema>;

// One batch of one product that arrived. A line can arrive as several batches (F11), so a line has
// one or more parts. Numbers stay strings until they are checked.
export type TPartDraft = {
  key: string;
  good: string;
  damaged: string;
  batch: string;
  // ISO date (yyyy-mm-dd).
  expiry: string;
};

export type TPartField = "good" | "damaged" | "batch" | "expiry";

export type TPartErrors = Partial<Record<TPartField, string>>;

export type TReceiptSummary = {
  good: number;
  damaged: number;
  // Pieces the order still expects after this receipt.
  stillExpected: number;
  // BDT owed to the supplier for the good pieces of this receipt.
  owed: string;
};

// Body of `POST /purchase-orders/{id}/receipts`.
export type TReceiptValues = {
  lines: {
    purchaseOrderItemId: string;
    quantityGood: number;
    quantityDamaged: number;
    batchNumber?: string;
    expiryDate?: string;
  }[];
  damageNote: string | null;
};
