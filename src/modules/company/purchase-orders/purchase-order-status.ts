import { addMoney, compareMoney, multiplyMoney, subtractMoney } from "@/lib/money";
import type {
  TPurchaseOrderDetail,
  TPurchaseOrderRow,
  TPurchaseOrderStatus,
} from "./purchase-orders.types";

// One label map for every screen that shows a purchase order status.
export const purchaseOrderStatusLabels: Record<TPurchaseOrderStatus, string> = {
  DRAFT: "Draft",
  WAITING_FOR_APPROVAL: "Waiting for approval",
  APPROVED: "Approved",
  ACCEPTED: "Accepted",
  DECLINED: "Declined",
  PARTLY_RECEIVED: "Partly received",
  RECEIVED: "Received",
  CLOSED: "Closed",
  CANCELLED: "Cancelled",
};

// Order of the tabs on the list page. Declined and Closed have their own tabs (F18).
export const purchaseOrderTabOrder: TPurchaseOrderStatus[] = [
  "DRAFT",
  "WAITING_FOR_APPROVAL",
  "APPROVED",
  "ACCEPTED",
  "PARTLY_RECEIVED",
  "RECEIVED",
  "DECLINED",
  "CLOSED",
  "CANCELLED",
];

// The steps of the happy path shown on the details page. "Waiting for approval" is a real step
// between draft and approved (F18).
export const purchaseOrderProgressSteps: TPurchaseOrderStatus[] = [
  "DRAFT",
  "WAITING_FOR_APPROVAL",
  "APPROVED",
  "ACCEPTED",
  "PARTLY_RECEIVED",
  "RECEIVED",
];

// Goods are still on their way to the warehouse.
export function isOnOrder(order: Pick<TPurchaseOrderRow, "status">) {
  return ["APPROVED", "ACCEPTED", "PARTLY_RECEIVED"].includes(order.status);
}

export function getOrderTotals(order: TPurchaseOrderDetail) {
  return order.items.reduce(
    (sum, line) => ({
      ordered: sum.ordered + line.quantityOrdered,
      good: sum.good + line.quantityGood,
      damaged: sum.damaged + line.quantityDamaged,
      outstanding: sum.outstanding + line.quantityOutstanding,
    }),
    { ordered: 0, good: 0, damaged: 0, outstanding: 0 },
  );
}

// The company owes only for good pieces (PRD: damaged pieces go to quarantine and are not paid).
export function getOrderOwed(order: TPurchaseOrderDetail) {
  return addMoney(
    "0.00",
    ...order.items.map((line) => multiplyMoney(line.unitBuyingPrice, line.quantityGood)),
  );
}

export function getOrderDue(order: TPurchaseOrderDetail) {
  const owed = getOrderOwed(order);
  return compareMoney(owed, order.paidAmount) === 1
    ? subtractMoney(owed, order.paidAmount)
    : "0.00";
}

// F9: the owner approves any amount. A manager with the approve permission approves up to the
// limit the owner set for that person; a missing limit means no cap is set.
export function canApproveOrder(input: {
  role: string;
  canApprovePo: boolean;
  approvalLimit: string | null;
  total: string;
}) {
  if (input.role === "owner") return true;
  if (input.role !== "manager" || !input.canApprovePo) return false;
  return input.approvalLimit === null || compareMoney(input.total, input.approvalLimit) <= 0;
}

// ISO date to "16 Dec". Fixed to UTC so the server and the browser print the same text.
export function formatOrderDate(iso: string) {
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatLate(days: number) {
  return days === 1 ? "1 day late" : `${days} days late`;
}
