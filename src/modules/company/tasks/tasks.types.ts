import { z } from "zod";
import { refSchema } from "@/types/api/common";
import { deliverySchema } from "../dispatch/dispatch.types";
import { salesOrderRowSchema } from "../sales-orders/sales-orders.types";

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

// A purchase order with goods still to receive.
export const receivingTaskSchema = z.object({
  purchaseOrder: z.object({ id: z.string(), poNumber: z.string() }),
  supplier: refSchema,
  warehouse: warehouseRefSchema,
  status: z.string(),
  promisedDeliveryDate: z.string().nullable(),
  lateDays: z.number(),
  lineCount: z.number(),
});
export type TReceivingTask = z.infer<typeof receivingTaskSchema>;

export const countTaskSchema = z.object({
  id: z.string(),
  countNumber: z.string(),
  warehouse: warehouseRefSchema,
  scopeType: z.string(),
  scopeCode: z.string().nullable(),
  status: z.string(),
  assignedTo: refSchema,
  lineCount: z.number(),
});
export type TCountTask = z.infer<typeof countTaskSchema>;

// `GET /tasks`: the open work of the signed-in member, grouped by job.
export const tasksSchema = z.object({
  receiving: z.array(receivingTaskSchema),
  picking: z.array(salesOrderRowSchema),
  deliveries: z.array(deliverySchema),
  // Older task responses do not yet return stock-count jobs.
  counts: z.array(countTaskSchema).default([]),
});
export type TTasks = z.infer<typeof tasksSchema>;
