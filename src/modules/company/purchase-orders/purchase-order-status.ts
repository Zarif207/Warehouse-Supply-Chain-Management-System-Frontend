import type { TPurchaseOrder, TPurchaseOrderStatus } from "./purchase-orders.types";

export const purchaseOrderStatusLabels: Record<TPurchaseOrderStatus, string> = {
  draft: "Draft",
  waiting_for_approval: "Waiting for approval",
  approved: "Approved",
  accepted: "Accepted",
  declined: "Declined",
  partly_received: "Partly received",
  received: "Received",
  closed: "Closed",
  cancelled: "Cancelled",
};

// Order of the tabs on the list page.
export const purchaseOrderStatusOrder: TPurchaseOrderStatus[] = [
  "draft",
  "waiting_for_approval",
  "approved",
  "accepted",
  "partly_received",
  "received",
  "declined",
  "closed",
  "cancelled",
];

// The steps of the happy path shown on the details page.
export const purchaseOrderProgressSteps: TPurchaseOrderStatus[] = [
  "draft",
  "approved",
  "accepted",
  "partly_received",
  "received",
];

// Goods are still on their way to the warehouse.
export function isOnOrder(order: TPurchaseOrder) {
  return ["approved", "accepted", "partly_received"].includes(order.status);
}

export function getOrderTotal(order: TPurchaseOrder) {
  return order.lines.reduce((sum, line) => sum + line.ordered * line.unitCost, 0);
}

export function getOrderTotals(order: TPurchaseOrder) {
  return order.lines.reduce(
    (sum, line) => ({
      ordered: sum.ordered + line.ordered,
      received: sum.received + line.received,
      good: sum.good + line.good,
      damaged: sum.damaged + line.damaged,
    }),
    { ordered: 0, received: 0, good: 0, damaged: 0 },
  );
}

// The company owes only for good pieces (PRD: damaged pieces go to quarantine and are not paid).
export function getOrderOwed(order: TPurchaseOrder) {
  return order.lines.reduce((sum, line) => sum + line.good * line.unitCost, 0);
}

// The owner approves any amount. A manager approves only up to the limit the owner set.
export function canApproveOrder(role: string, total: number, managerLimit: number) {
  if (role === "owner") return true;
  return role === "manager" && total <= managerLimit;
}

// ISO date to "16 Dec". Fixed to UTC so the server and the browser print the same text.
export function formatOrderDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatLate(days: number) {
  return days === 1 ? "1 day late" : `${days} days late`;
}
