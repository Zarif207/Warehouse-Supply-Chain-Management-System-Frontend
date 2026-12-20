import type { TSalesOrder, TSalesOrderStatus } from "./sales-orders.types";

export const salesOrderStatusLabels: Record<TSalesOrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  picking: "Picking",
  packed: "Packed",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
  partly_delivered: "Partly delivered",
  delivery_failed: "Delivery failed",
  returned: "Returned",
  cancelled: "Cancelled",
};

// The columns of the board, in the order goods move through the warehouse.
export const salesOrderBoardStatuses: TSalesOrderStatus[] = [
  "pending",
  "confirmed",
  "picking",
  "packed",
  "out_for_delivery",
];

// The steps of the happy path shown on the details page.
export const salesOrderProgressSteps: TSalesOrderStatus[] = [
  "pending",
  "confirmed",
  "picking",
  "packed",
  "out_for_delivery",
  "delivered",
];

export function getOrderTotal(order: TSalesOrder) {
  return order.lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
}

export function getOrderUnits(order: TSalesOrder) {
  return order.lines.reduce((sum, line) => sum + line.quantity, 0);
}

// Pieces the warehouse cannot cover today. A Pending order shows this so the manager can reduce
// the quantity before confirming; an order that cannot be covered cannot be confirmed.
export function getShortage(order: TSalesOrder) {
  return order.lines.reduce((sum, line) => sum + Math.max(line.quantity - line.available, 0), 0);
}

// A new order above the credit limit shows a warning; the manager can still confirm it.
export function isOverCreditLimit(order: TSalesOrder) {
  return order.shopDue + getOrderTotal(order) > order.creditLimit;
}

// Goods are reserved from confirmation until they leave the warehouse.
export function isReserved(status: TSalesOrderStatus) {
  return ["confirmed", "picking", "packed"].includes(status);
}

// An order can be cancelled until the goods leave the warehouse.
export function canCancel(status: TSalesOrderStatus) {
  return ["pending", "confirmed", "picking", "packed"].includes(status);
}

export function getSourceLabel(order: TSalesOrder) {
  return order.salesRep ? `SR · ${order.salesRep}` : "Phone order";
}
