import { z } from "zod";
import { moneySchema, refSchema } from "@/types/api/common";

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

export const lossKinds = ["DISPOSED", "COUNT_DIFFERENCE"] as const;
export type TLossKind = (typeof lossKinds)[number];

// `GET /reports`: the figures of the report library, read at `dataAsOf`. A manager gets the
// warehouses they manage; supplier dues are for the owner only.
export const reportsSchema = z.object({
  dataAsOf: z.string(),
  stockValueByWarehouse: z.array(z.object({ warehouse: warehouseRefSchema, value: moneySchema })),
  shopDues: z.array(z.object({ shop: refSchema, due: moneySchema })),
  supplierDues: z.array(z.object({ supplier: refSchema, due: moneySchema })).default([]),
  losses: z.array(
    z.object({
      kind: z.enum(lossKinds),
      product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
      warehouse: warehouseRefSchema,
      quantity: z.number(),
      value: moneySchema,
      at: z.string(),
    }),
  ),
  transferDifferences: z.array(
    z.object({ transferNumber: z.string(), value: moneySchema, receivedAt: z.string() }),
  ),
});
export type TReports = z.infer<typeof reportsSchema>;
