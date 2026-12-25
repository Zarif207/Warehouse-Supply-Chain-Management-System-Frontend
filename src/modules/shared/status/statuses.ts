import type { TStatusTone } from "@/components/status/StatusPill";

// One map from a backend status to its words and colour, shared by every screen (UI-05).
type TStatusLook = { label: string; tone: TStatusTone };

export const purchaseOrderStatuses = {
  DRAFT: { label: "Draft", tone: "neutral" },
  WAITING_FOR_APPROVAL: { label: "Waiting for approval", tone: "waiting" },
  APPROVED: { label: "Approved", tone: "progress" },
  ACCEPTED: { label: "Accepted", tone: "progress" },
  DECLINED: { label: "Declined", tone: "problem" },
  PARTLY_RECEIVED: { label: "Partly received", tone: "waiting" },
  RECEIVED: { label: "Received", tone: "done" },
  CLOSED: { label: "Closed", tone: "neutral" },
  CANCELLED: { label: "Cancelled", tone: "neutral" },
} as const satisfies Record<string, TStatusLook>;

export const salesOrderStatuses = {
  PENDING: { label: "Pending", tone: "waiting" },
  CONFIRMED: { label: "Confirmed", tone: "progress" },
  PICKING: { label: "Picking", tone: "progress" },
  PACKED: { label: "Packed", tone: "progress" },
  OUT_FOR_DELIVERY: { label: "Out for delivery", tone: "moving" },
  DELIVERED: { label: "Delivered", tone: "done" },
  PARTLY_DELIVERED: { label: "Partly delivered", tone: "waiting" },
  DELIVERY_FAILED: { label: "Delivery failed", tone: "problem" },
  RETURNED: { label: "Returned", tone: "neutral" },
  CANCELLED: { label: "Cancelled", tone: "neutral" },
} as const satisfies Record<string, TStatusLook>;

export const paymentStatuses = {
  UNPAID: { label: "Unpaid", tone: "problem" },
  PARTLY_PAID: { label: "Partly paid", tone: "waiting" },
  PAID: { label: "Paid", tone: "done" },
} as const satisfies Record<string, TStatusLook>;

export const deliveryStatuses = {
  ASSIGNED: { label: "Assigned", tone: "neutral" },
  OUT: { label: "On the way", tone: "moving" },
  DELIVERED: { label: "Delivered", tone: "done" },
  PARTLY_DELIVERED: { label: "Partly delivered", tone: "waiting" },
  FAILED: { label: "Failed", tone: "problem" },
} as const satisfies Record<string, TStatusLook>;

export const memberStatuses = {
  ACTIVE: { label: "Active", tone: "done" },
  INVITED: { label: "Invited", tone: "waiting" },
  INACTIVE: { label: "Inactive", tone: "neutral" },
  EXPIRED: { label: "Link expired", tone: "problem" },
} as const satisfies Record<string, TStatusLook>;

export type TPurchaseOrderStatus = keyof typeof purchaseOrderStatuses;
export type TSalesOrderStatus = keyof typeof salesOrderStatuses;
export type TPaymentStatus = keyof typeof paymentStatuses;
