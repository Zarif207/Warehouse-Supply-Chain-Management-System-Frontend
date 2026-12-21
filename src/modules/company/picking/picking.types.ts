import { z } from "zod";
import { refSchema } from "@/types/api/common";

// One reserved batch on one shelf for one order (`GET /pick-lists`). The shelf screen groups the
// lines of the same shelf, product and batch so staff pick them in one stop.
export const pickLineSchema = z.object({
  id: z.string(),
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
  product: z.object({
    id: z.string(),
    name: z.string(),
    sku: z.string(),
    barcode: z.string().nullable(),
  }),
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  quantity: z.number(),
  pickedQuantity: z.number(),
  pickedAt: z.string().nullable(),
  quantityMissing: z.number().optional(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string(), status: z.string() }),
  shop: refSchema,
  assignedTo: refSchema.nullable(),
});
export type TPickLine = z.infer<typeof pickLineSchema>;

// `GET /sales-orders/{id}/packing`.
export const packingSchema = z.object({
  salesOrder: z.object({ id: z.string(), soNumber: z.string(), status: z.string() }),
  shop: z.object({ id: z.string(), name: z.string(), area: z.string().nullish() }),
  assignedTo: refSchema.nullable(),
  lines: z.array(
    z.object({
      salesOrderItemId: z.string(),
      product: z.object({
        id: z.string(),
        name: z.string(),
        sku: z.string(),
        barcode: z.string().nullable(),
      }),
      quantity: z.number(),
      picked: z.number(),
      scanned: z.number(),
    }),
  ),
});
export type TPacking = z.infer<typeof packingSchema>;
export type TPackLine = TPacking["lines"][number];

export type TPickStatus = "todo" | "picked" | "missing";

// A shelf stop: every pick line of the same shelf, product and batch.
export type TPickItem = {
  key: string;
  shelfCode: string;
  product: TPickLine["product"];
  batchNumber: string;
  quantity: number;
  // Pieces still to take: quantity minus what is picked or reported missing.
  remaining: number;
  lines: TPickLine[];
  status: TPickStatus;
};

export type TPickInput = { lineId: string; code: string; quantity: number; clientScanId: string };
export type TMissingInput = { lineId: string; quantityMissing: number };
export type TResolveInput = { lineId: string; action: "REDUCE_ORDER" | "REALLOCATE" };
export type TPackInput = {
  orderId: string;
  lines: { salesOrderItemId: string; scanned: number }[];
};
