import { z } from "zod";
import { moneySchema } from "@/types/api/common";
import {
  purchaseOrderItemSchema,
  purchaseOrderStatuses,
} from "../company/purchase-orders/purchase-orders.types";

// A purchase order as the supplier sees it. The supplier works inside one company at a time, so
// the order does not repeat the company name.
export const portalOrderSchema = z.object({
  id: z.string(),
  poNumber: z.string(),
  status: z.enum(purchaseOrderStatuses),
  totalAmount: moneySchema,
  requestedDeliveryDate: z.string().nullable(),
  // One promised date, given when the supplier accepts.
  promisedDeliveryDate: z.string().nullable(),
  declineReason: z.string().nullable(),
  sentAt: z.string().nullable(),
  deliverTo: z.object({ name: z.string(), address: z.string().nullable() }),
  notes: z.string().nullable(),
  items: z.array(purchaseOrderItemSchema),
  receipts: z.array(
    z.object({
      grnNumber: z.string(),
      receivedAt: z.string(),
      quantityGood: z.number(),
      quantityDamaged: z.number(),
    }),
  ),
});
export type TPortalOrder = z.infer<typeof portalOrderSchema>;
export type TPortalOrderStatus = TPortalOrder["status"];

// `GET /portal/dashboard`: counts and the amount the company owes this supplier.
export const portalDashboardSchema = z.object({
  newOrders: z.number(),
  acceptedOrders: z.number(),
  due: moneySchema,
});
export type TPortalDashboard = z.infer<typeof portalDashboardSchema>;

// What one question to `GET /portal/purchase-orders` asks for.
export type TPortalOrderQuery = {
  status?: TPortalOrderStatus;
  search?: string;
  sortOrder?: "asc" | "desc";
  page: number;
  limit: number;
};

export type TPortalAnswer =
  { kind: "accept"; promisedDeliveryDate: string } | { kind: "decline"; reason: string };
