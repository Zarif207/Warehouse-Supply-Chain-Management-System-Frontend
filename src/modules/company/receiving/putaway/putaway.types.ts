import { z } from "zod";

const shelfRefSchema = z.object({ id: z.string(), code: z.string(), type: z.string() });

// One row of `GET /putaways`: good pieces that wait on the receiving dock. They are not available
// to sell until staff put them on a shelf (PRD "Receiving and quality check").
export const putawayTaskSchema = z.object({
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
  shelf: shelfRefSchema,
  // Pieces still waiting at the dock.
  onHand: z.number(),
  reserved: z.number(),
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  suggestedShelf: shelfRefSchema.nullable(),
});
export type TPutawayTask = z.infer<typeof putawayTaskSchema>;

export type TPutawayDraft = {
  quantity: string;
  shelfId: string;
};

// Body of `POST /putaways`: one line per move.
export type TPutawayLine = { stockBalanceId: string; shelfId: string; quantity: number };

// What the page shows after a move. Built from what staff submitted.
export type TPutawayRecord = {
  id: string;
  productName: string;
  quantity: number;
  shelfCode: string;
  isQuarantine: boolean;
  by: string;
};

// What the task card hands to the page when staff confirm a move.
export type TPutawayInput = {
  quantity: number;
  shelfId: string;
  shelfCode: string;
  isQuarantine: boolean;
};
