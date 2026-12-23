import { z } from "zod";
import { moneySchema } from "@/types/api/common";
import { movementSchema } from "../inventory/inventory.types";
import { salesOrderRowSchema } from "../sales-orders/sales-orders.types";

// `GET /dashboard` for the owner and the manager. The manager's figures are for the warehouses
// they manage; `supplierDue` is only for the owner.
export const managementDashboardSchema = z.object({
  dataAsOf: z.string(),
  stockValue: moneySchema,
  shopDue: moneySchema,
  supplierDue: moneySchema.nullable(),
  counts: z.object({
    purchaseOrdersWaitingForApproval: z.number(),
    salesOrdersPending: z.number(),
    outForDelivery: z.number(),
    lateArrivals: z.number(),
    countsToApprove: z.number(),
    batchesExpiringSoon: z.number(),
    batchesExpired: z.number(),
  }),
  stockFlow: z.array(
    z.object({ date: z.string(), piecesReceived: z.number(), piecesShipped: z.number() }),
  ),
  salesLast30Days: moneySchema,
  warehouses: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      code: z.string(),
      shelvesTotal: z.number(),
      shelvesUsed: z.number(),
      stockValue: moneySchema,
    }),
  ),
  recentMovements: z.array(movementSchema),
});
export type TManagementDashboard = z.infer<typeof managementDashboardSchema>;

// `GET /dashboard` for staff: the open work in their warehouses and their own open orders.
export const staffDashboardSchema = z.object({
  dataAsOf: z.string(),
  counts: z.object({
    goodsToReceive: z.number(),
    ordersToPick: z.number(),
    myDeliveries: z.number(),
    myOpenSalesOrders: z.number(),
  }),
  openOrders: z.array(salesOrderRowSchema),
});
export type TStaffDashboard = z.infer<typeof staffDashboardSchema>;

// The shapes the dashboard sections draw. `dashboard-view.ts` builds them from the payloads.
export type TDashboardStat = {
  id: string;
  label: string;
  // Already formatted, for example "BDT 5,775,375.00" or "16".
  value: string;
  hint: string;
  // Page under /workspace/[companySlug]/ where the user solves the problem.
  segment: string;
  isProblem: boolean;
};

export type TDashboardSuggestion = {
  id: string;
  label: string;
  title: string;
  detail: string;
  actionLabel: string;
  segment: string;
};

export type TStockFlowDay = {
  // Short label such as "6 Dec"; only some days show it under the chart.
  label: string;
  received: number;
  shipped: number;
};

export type TApprovalItem = {
  id: string;
  kind: string;
  title: string;
  segment: string;
};

export type TSpaceRow = {
  id: string;
  name: string;
  // The right-hand figure, for example "78%".
  value: string;
  // 0 to 100, the width of the bar.
  share: number;
  detail: string;
};

export type TMovementRow = {
  id: string;
  time: string;
  type: string;
  product: string;
  shelf: string;
  change: number;
  by: string;
};
