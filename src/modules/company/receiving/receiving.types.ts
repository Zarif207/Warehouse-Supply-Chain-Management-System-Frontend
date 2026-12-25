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
  // Good pieces the order still expects. Damaged pieces do not count against it.
  quantityOutstanding: z.number(),
  // Staff never see buying prices.
  unitBuyingPrice: moneySchema.nullable(),
  // Where this product is held now; null for a product that was never put on a shelf.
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

// One product and batch being counted. A line can arrive as several batches, so a line has one or
// more parts. Typed numbers stay strings until they are used.
export type TCountPart = {
  key: string;
  itemId: string;
  cartons: string;
  pieces: string;
  // Which of the two numbers the pad types into.
  unit: "cartons" | "pieces";
  batch: string;
  // ISO date (yyyy-mm-dd).
  expiry: string;
  // Positions of the squares tapped as damaged.
  marks: number[];
  // Used instead of the squares when there are too many pieces to draw.
  damagedTyped: string;
};

export type TCountDraft = {
  parts: TCountPart[];
  damageNote: string;
  // The key of the last send and what it carried: the same body keeps the same key.
  sent: { key: string; body: string } | null;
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
