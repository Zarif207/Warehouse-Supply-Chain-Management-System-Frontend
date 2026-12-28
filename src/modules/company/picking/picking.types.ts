import { z } from "zod";

// `GET /pick-lists`: one line per shelf and batch of one order.
export const pickLineSchema = z.object({
  id: z.string(),
  warehouse: z.object({ id: z.string(), name: z.string(), code: z.string() }),
  shelf: z.object({ id: z.string(), code: z.string() }),
  product: z.object({
    id: z.string(),
    name: z.string(),
    sku: z.string(),
    barcode: z.string().nullable(),
  }),
  batch: z.object({ batchNumber: z.string(), expiryDate: z.string().nullish() }).nullable(),
  quantity: z.number(),
  pickedQuantity: z.number(),
  salesOrder: z.object({ id: z.string(), soNumber: z.string(), status: z.string() }),
  shop: z.object({ id: z.string(), name: z.string() }),
});
export type TPickLine = z.infer<typeof pickLineSchema>;

// The sales orders in `GET /tasks`: what waits to be picked.
export const pickTaskSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  shop: z.object({ id: z.string(), name: z.string() }),
  status: z.string(),
  requestedDeliveryDate: z.string().nullable(),
  area: z.string().nullable(),
  pieces: z.number(),
});
export type TPickTask = z.infer<typeof pickTaskSchema>;

export const pickTasksSchema = z.object({ picking: z.array(pickTaskSchema) });

// The parts of `GET /sales-orders/{id}` that picking and packing show.
export const pickOrderSchema = z.object({
  id: z.string(),
  soNumber: z.string(),
  status: z.string(),
  totalAmount: z.string(),
  deliveryAddress: z.string().nullable(),
  shop: z.object({
    name: z.string(),
    contactPerson: z.string().nullable(),
    phone: z.string(),
    area: z.string().nullable(),
    address: z.string().nullable(),
  }),
  invoices: z.array(
    z.object({ id: z.string(), invoiceNumber: z.string(), isCurrent: z.boolean() }),
  ),
});
export type TPickOrder = z.infer<typeof pickOrderSchema>;

// `GET /sales-orders/{id}/packing`
export const packingSchema = z.object({
  salesOrder: z.object({ id: z.string(), soNumber: z.string(), status: z.string() }),
  shop: z.object({ id: z.string(), name: z.string(), area: z.string().nullable() }),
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
    }),
  ),
});
export type TPacking = z.infer<typeof packingSchema>;
export type TPackingLine = TPacking["lines"][number];

export type TPickInput = {
  lineId: string;
  quantity: number;
  code?: string;
  // The same id is sent again when the same scan is sent again, so it counts once.
  clientScanId: string;
};
