import type { TStatusTone } from "@/components/status/StatusPill";
import { addDays, formatDayMonth } from "@/lib/formatDate";
import type { TSalesOrderRow, TSalesOrderStatus } from "./sales-orders.types";

// PRD names, one map for every screen.
export const salesOrderStatusLabels: Record<TSalesOrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PICKING: "Picking",
  PACKED: "Packed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  PARTLY_DELIVERED: "Partly delivered",
  DELIVERY_FAILED: "Delivery failed",
  RETURNED: "Returned",
  CANCELLED: "Cancelled",
};

export const salesOrderTones: Record<TSalesOrderStatus, TStatusTone> = {
  PENDING: "waiting",
  CONFIRMED: "progress",
  PICKING: "progress",
  PACKED: "progress",
  OUT_FOR_DELIVERY: "moving",
  DELIVERED: "done",
  PARTLY_DELIVERED: "waiting",
  DELIVERY_FAILED: "problem",
  RETURNED: "problem",
  CANCELLED: "neutral",
};

// The seven stops of an order (13.1).
export const orderStops = [
  "Entered",
  "Confirmed",
  "Picking",
  "Packed",
  "On the road",
  "Delivered",
  "Paid",
] as const;

// Statuses that are not one of the stops end the line with a pill.
const endings: TSalesOrderStatus[] = [
  "PARTLY_DELIVERED",
  "DELIVERY_FAILED",
  "RETURNED",
  "CANCELLED",
];

export function orderProgress(order: TSalesOrderRow) {
  const stops: Record<TSalesOrderStatus, number> = {
    PENDING: 0,
    CONFIRMED: 1,
    PICKING: 2,
    PACKED: 3,
    OUT_FOR_DELIVERY: 4,
    DELIVERED: order.paymentStatus === "PAID" ? 6 : 5,
    PARTLY_DELIVERED: 5,
    DELIVERY_FAILED: 4,
    RETURNED: 5,
    CANCELLED: order.confirmedAt ? 1 : 0,
  };
  return { stop: stops[order.status], isEnded: endings.includes(order.status) };
}

// The second line under the amount: what is still to happen.
export function orderWhen(order: TSalesOrderRow, today: string) {
  if (order.status === "CANCELLED" || order.status === "RETURNED") return null;
  if (order.status === "DELIVERED" || order.status === "PARTLY_DELIVERED") {
    if (order.paymentStatus === "PAID") return { text: "Paid", isLate: false };
    return order.isOverdue ? { text: "Overdue", isLate: true } : { text: "To pay", isLate: false };
  }
  const wanted = order.requestedDeliveryDate;
  if (!wanted) return null;
  if (wanted === today) return { text: "Today", isLate: false };
  if (wanted === addDays(today, 1)) return { text: "Tomorrow", isLate: false };
  return { text: formatDayMonth(wanted), isLate: wanted < today };
}

// An order can be cancelled until the goods leave the warehouse.
export function canCancel(status: TSalesOrderStatus) {
  return ["PENDING", "CONFIRMED", "PICKING", "PACKED"].includes(status);
}
