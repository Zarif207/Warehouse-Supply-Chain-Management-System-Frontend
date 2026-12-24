import { z } from "zod";
import { refSchema } from "@/types/api/common";

export const countScopeTypes = ["SHELF", "RACK", "ZONE", "WAREHOUSE"] as const;
export type TCountScopeType = (typeof countScopeTypes)[number];

export const countStatuses = [
  "OPEN",
  "SUBMITTED",
  "PARTLY_APPROVED",
  "APPROVED",
  "CANCELLED",
] as const;
export type TCountStatus = (typeof countStatuses)[number];

export const countLineStatuses = [
  "NOT_COUNTED",
  "MATCHED",
  "NEEDS_REASON",
  "PENDING_APPROVAL",
  "APPROVED",
  "REJECTED",
  "RECOUNT",
] as const;
export type TCountLineStatus = (typeof countLineStatuses)[number];

// The correction reasons of the PRD: damaged, lost, found, expired or entry mistake.
export const countReasons = ["DAMAGED", "LOST", "FOUND", "EXPIRED", "ENTRY_MISTAKE"] as const;
export type TCountReason = (typeof countReasons)[number];

const warehouseRefSchema = z.object({ id: z.string(), name: z.string(), code: z.string() });

export const countLineSchema = z.object({
  id: z.string(),
  shelf: z.object({ id: z.string(), code: z.string(), type: z.string() }),
  product: z.object({ id: z.string(), name: z.string(), sku: z.string() }),
  batch: z
    .object({ id: z.string(), batchNumber: z.string(), expiryDate: z.string().nullable() })
    .nullable(),
  // The blind projection for staff leaves out the system's figure and the difference, so counters
  // cannot copy it.
  systemQtyAtStart: z.number().optional(),
  difference: z.number().nullable().optional(),
  countedQty: z.number().nullable(),
  countedBy: refSchema.nullable(),
  reason: z.enum(countReasons).nullable(),
  note: z.string().nullable(),
  lineStatus: z.enum(countLineStatuses),
  decidedBy: refSchema.nullable(),
  decidedAt: z.string().nullable(),
});
export type TCountLine = z.infer<typeof countLineSchema>;

export const stockCountSchema = z.object({
  id: z.string(),
  countNumber: z.string(),
  warehouse: warehouseRefSchema,
  scopeType: z.enum(countScopeTypes),
  // Code of the shelf, rack or zone being counted; null for a whole warehouse.
  scopeCode: z.string().nullable(),
  status: z.enum(countStatuses),
  assignedTo: refSchema,
  startedBy: refSchema,
  startedAt: z.string(),
  submittedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  // The detail read carries every line; the list may leave them out.
  items: z.array(countLineSchema).default([]),
});
export type TStockCount = z.infer<typeof stockCountSchema>;

export type TStartCountValues = {
  warehouseId: string;
  scopeType: TCountScopeType;
  scopeRefId: string | null;
  assignedToMemberId: string;
};

export type TCountLineInput = {
  lineId: string;
  countedQty: number;
  reason?: TCountReason;
  note?: string;
};
