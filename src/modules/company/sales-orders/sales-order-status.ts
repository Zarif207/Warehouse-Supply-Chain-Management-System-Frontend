import { addMoney, compareMoney } from "@/lib/money";
import type {
  TPaymentStatus,
  TSalesOrderDetail,
  TSalesOrderRow,
  TSalesOrderStatus,
} from "./sales-orders.types";

// PRD names, one map for every screen (F17).
export const salesOrderStatusLabels: Record<TSalesOrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  PICKING: "Picking",
  PACKED: "Packed",
  OUT_FOR_DELIVERY: "Out for delivery",
  DELIVERED: "Delivered",
  PARTLY_DELIVERED: "Partly delivered",
  RETURNED: "Returned",
  CANCELLED: "Cancelled",
};

// The columns of the board, in the order goods move through the warehouse.
export const salesOrderBoardStatuses: TSalesOrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PICKING",
  "PACKED",
  "OUT_FOR_DELIVERY",
];

// The steps of the happy path shown on the details page.
export const salesOrderProgressSteps: TSalesOrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PICKING",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

// Four payment states: three are stored, Overdue is derived from `isOverdue` (F3).
export function getPaymentLabel(order: Pick<TSalesOrderRow, "paymentStatus" | "isOverdue">) {
  if (order.paymentStatus !== "PAID" && order.isOverdue) return "Overdue";
  const labels: Record<TPaymentStatus, string> = {
    UNPAID: "Unpaid",
    PARTLY_PAID: "Partly paid",
    PAID: "Paid",
  };
  return labels[order.paymentStatus];
}

// Pieces the warehouse cannot cover today. A Pending order shows this so the manager can reduce
// the quantity before confirming; an order that cannot be covered cannot be confirmed.
export function getShortage(order: TSalesOrderDetail) {
  return order.items.reduce((sum, line) => sum + line.quantityShort, 0);
}

// A new order above the credit limit asks for a reason; a manager can still confirm it.
export function isOverCreditLimit(order: TSalesOrderDetail) {
  const exposure = addMoney(order.shop.due, order.totalAmount);
  return compareMoney(exposure, order.shop.creditLimit) === 1;
}

// An order can be cancelled until the goods leave the warehouse.
export function canCancel(status: TSalesOrderStatus) {
  return ["PENDING", "CONFIRMED", "PICKING", "PACKED"].includes(status);
}

export function getSourceLabel(order: Pick<TSalesOrderRow, "salesRep">) {
  return order.salesRep ? `SR · ${order.salesRep.name}` : "Phone order";
}

// "Today", "Overdue" or the requested date, for the due column.
export function getDueLabel(order: TSalesOrderRow, today: string) {
  if (order.isOverdue) return "Overdue";
  if (order.requestedDeliveryDate === today) return "Today";
  return order.requestedDeliveryDate ?? "—";
}
