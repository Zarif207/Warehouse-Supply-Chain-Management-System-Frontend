import type { TStatusTone } from "@/components/status/StatusPill";
import { formatDayMonth } from "@/lib/formatDate";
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

export const purchaseOrderTones: Record<TPurchaseOrderStatus, TStatusTone> = {
  DRAFT: "neutral",
  WAITING_FOR_APPROVAL: "waiting",
  APPROVED: "progress",
  ACCEPTED: "progress",
  DECLINED: "problem",
  PARTLY_RECEIVED: "waiting",
  RECEIVED: "done",
  CLOSED: "neutral",
  CANCELLED: "neutral",
};

// The four columns of the board (10.1); the tabs of the list follow them.
export const orderGroups = [
  {
    key: "waiting",
    label: "Waiting for approval",
    dot: "bg-amber",
    statuses: ["WAITING_FOR_APPROVAL"],
  },
  { key: "supplier", label: "With supplier", dot: "bg-info", statuses: ["APPROVED"] },
  { key: "way", label: "On the way", dot: "bg-luxe", statuses: ["ACCEPTED", "PARTLY_RECEIVED"] },
  {
    key: "finished",
    label: "Finished",
    dot: "bg-success",
    statuses: ["RECEIVED", "CLOSED", "DECLINED", "CANCELLED"],
  },
] as const satisfies readonly {
  key: string;
  label: string;
  dot: string;
  statuses: readonly TPurchaseOrderStatus[];
}[];

export type TOrderGroup = (typeof orderGroups)[number];

const open: TPurchaseOrderStatus[] = ["APPROVED", "ACCEPTED", "PARTLY_RECEIVED"];

// The line under the number: how late the goods are, or the day they were promised.
export function orderDay(order: TPurchaseOrderRow) {
  if (order.lateDays > 0 && open.includes(order.status)) {
    return { text: formatLate(order.lateDays), isLate: true };
  }
  return order.promisedDeliveryDate
    ? { text: formatDayMonth(order.promisedDeliveryDate), isLate: false }
    : null;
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

// The owner approves any amount. A manager with the approve permission approves up to the limit
// the owner set for that person; a missing limit means no cap is set.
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

// ISO date to "16 Dec".
export function formatOrderDate(iso: string) {
  return formatDayMonth(iso.slice(0, 10));
}

export function formatLate(days: number) {
  return days === 1 ? "1 day late" : `${days} days late`;
}
