import { z } from "zod";

const shelfRefSchema = z.object({ id: z.string(), code: z.string(), type: z.string() });
const productSchema = z.object({ id: z.string(), name: z.string(), sku: z.string() });

// One row of `GET /putaways`: good pieces that wait in the receiving area. Shops cannot buy them
// until staff put them on a shelf.
export const putawayTaskSchema = z.object({
  stockBalanceId: z.string(),
  product: productSchema,
  batch: z
    .object({
      id: z.string(),
      batchNumber: z.string(),
      expiryDate: z.string().nullable(),
      status: z.string(),
    })
    .nullable(),
  shelf: shelfRefSchema,
  // Pieces still waiting.
  onHand: z.number(),
  reserved: z.number(),
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  suggestedShelf: shelfRefSchema.nullable(),
});
export type TPutawayTask = z.infer<typeof putawayTaskSchema>;

// Body of `POST /putaways`: one line per move.
export type TPutawayLine = { stockBalanceId: string; shelfId: string; quantity: number };

export const putawayResultSchema = z.object({
  product: productSchema,
  toShelf: shelfRefSchema,
  quantity: z.number(),
  stillWaiting: z.number(),
});
export type TPutawayResult = z.infer<typeof putawayResultSchema>;

// The part of `GET /products/lookup` needed to tell which product a scanned code belongs to.
export const productCodeSchema = z.object({
  id: z.string(),
  sku: z.string(),
  barcode: z.string().nullish(),
});
export type TProductCode = z.infer<typeof productCodeSchema>;
