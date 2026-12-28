import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TPickLine } from "../picking/picking.types";
import type { TArrival } from "../receiving/receiving.types";
import type { TTasks } from "./tasks.types";

export type TTaskKind = "receive" | "pick" | "deliver" | "count";

export type TTaskItem = {
  id: string;
  kind: TTaskKind;
  title: string;
  meta: string;
  detail: string;
  segment: string;
  action: string;
  status: string;
  isLate: boolean;
  date: string | null;
  priority: number;
  productName?: string;
  progress?: { picked: number; total: number };
};

export type TTaskGroup = {
  id: TTaskKind;
  label: string;
  hint: string;
  segment: string;
  items: TTaskItem[];
};

type TTaskDetails = {
  today: string;
  arrivals?: TArrival[];
  pickLines?: TPickLine[];
  // Staff may open only their own delivery attempts.
  memberId?: string;
};

export const taskColumns: Omit<TTaskGroup, "items">[] = [
  { id: "receive", label: "Receive", hint: "Goods waiting at the dock", segment: "receiving" },
  { id: "pick", label: "Pick", hint: "Orders for your warehouse", segment: "picking" },
  { id: "deliver", label: "Deliver", hint: "Ready to leave or on the road", segment: "dispatch" },
  { id: "count", label: "Count", hint: "Counts given to you", segment: "stock-adjustments" },
];

// Task transitions still happen in their existing pages. None of these links writes server data.
export function buildTaskGroups(tasks: TTasks, details: TTaskDetails): TTaskGroup[] {
  const { today, arrivals = [], pickLines = [], memberId } = details;
  const arrivalsById = new Map(arrivals.map((arrival) => [arrival.purchaseOrder.id, arrival]));
  const picksById = new Map<string, TPickLine[]>();
  for (const line of pickLines) {
    const lines = picksById.get(line.salesOrder.id) ?? [];
    lines.push(line);
    picksById.set(line.salesOrder.id, lines);
  }
  const items: Record<TTaskKind, TTaskItem[]> = {
    receive: tasks.receiving.map((task) => {
      const arrival = arrivalsById.get(task.purchaseOrder.id);
      const pieces = arrival?.lines.reduce((sum, line) => sum + line.quantityOutstanding, 0);
      const date = task.promisedDeliveryDate?.slice(0, 10) ?? null;
      const isLate = task.lateDays > 0;
      const count =
        pieces === undefined ? `${task.lineCount} lines` : `${formatCount(pieces)} pieces`;
      return {
        id: task.purchaseOrder.id,
        kind: "receive",
        title: task.supplier.name,
        meta: `${task.purchaseOrder.poNumber} · ${task.warehouse.name}`,
        detail: count,
        productName: arrival?.lines[0]?.product.name,
        segment: `receiving?order=${task.purchaseOrder.id}`,
        action: "Start counting",
        status: isLate
          ? `${task.lateDays} ${task.lateDays === 1 ? "day" : "days"} late`
          : dueStatus(date, today),
        isLate,
        date,
        priority: isLate ? 0 : date === today ? 1 : 4,
      };
    }),
    pick: tasks.picking.map((order) => {
      const lines = picksById.get(order.id) ?? [];
      const total = lines.reduce((sum, line) => sum + line.quantity, 0);
      const picked = lines.reduce((sum, line) => sum + line.pickedQuantity, 0);
      const date = order.requestedDeliveryDate?.slice(0, 10) ?? null;
      const isLate = date !== null && date < today;
      return {
        id: order.id,
        kind: "pick",
        title: order.shop.name,
        meta: order.soNumber,
        detail: `${formatCount(order.pieces)} pieces`,
        productName: lines[0]?.product.name,
        progress: total > 0 ? { picked, total } : undefined,
        segment: `picking/${order.id}`,
        action: order.status === "PICKING" ? "Continue picking" : "Start picking",
        status: dueStatus(date, today),
        isLate,
        date,
        priority: isLate ? 0 : 3,
      };
    }),
    deliver: tasks.deliveries
      .filter((delivery) => !memberId || delivery.assignedTo?.id === memberId)
      .map((delivery) => ({
        id: delivery.id,
        kind: "deliver",
        title: delivery.shop.name,
        meta: [delivery.salesOrder.soNumber, delivery.shop.area].filter(Boolean).join(" · "),
        detail: `${formatCount(delivery.pieces)} pieces · ${formatMoney(delivery.totalAmount)}`,
        segment: `dispatch/${delivery.id}`,
        action: "Deliver",
        status: delivery.status === "OUT" ? "On the road" : "Ready to leave",
        isLate: false,
        date: null,
        priority: delivery.status === "OUT" ? 2 : 4,
      })),
    count: (tasks.counts ?? []).map((count) => ({
      id: count.id,
      kind: "count",
      title: count.warehouse.name,
      meta: `${count.countNumber} · ${count.scopeCode ?? "Whole warehouse"}`,
      detail: `${count.lineCount} lines`,
      segment: "stock-adjustments",
      action: "Open counts",
      status: "To count",
      isLate: false,
      date: null,
      priority: 5,
    })),
  };

  return taskColumns.map((column) => ({
    ...column,
    items: items[column.id].toSorted(compareTasks),
  }));
}

export function compareTasks(a: TTaskItem, b: TTaskItem) {
  return a.priority - b.priority || (a.date ?? "9999").localeCompare(b.date ?? "9999");
}

function dueStatus(date: string | null, today: string) {
  if (!date) return "No date given";
  if (date === today) return "Today";
  if (date < today) return "Late";
  return formatDayMonth(date);
}
