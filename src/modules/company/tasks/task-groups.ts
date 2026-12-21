import type { TTasks } from "./tasks.types";

export type TTaskItem = { id: string; title: string; meta: string; segment: string };

export type TTaskGroup = {
  id: string;
  label: string;
  hint: string;
  segment: string;
  items: TTaskItem[];
};

// The four jobs a staff member does. Each group links to the page where the job is done.
export function buildTaskGroups(tasks: TTasks): TTaskGroup[] {
  return [
    {
      id: "receive",
      label: "Goods to receive",
      hint: "Purchase orders waiting at the dock",
      segment: "receiving",
      items: tasks.receiving.map((task) => ({
        id: task.purchaseOrder.id,
        title: `Receive ${task.purchaseOrder.poNumber} from ${task.supplier.name}`,
        meta:
          task.lateDays > 0
            ? `${task.lateDays} ${task.lateDays === 1 ? "day" : "days"} late · ${task.warehouse.name}`
            : `${task.lineCount} lines · ${task.warehouse.name}`,
        segment: "receiving",
      })),
    },
    {
      id: "pick",
      label: "Orders to pick",
      hint: "Assigned to your warehouse",
      segment: "picking",
      items: tasks.picking.map((order) => ({
        id: order.id,
        title: `Pick order ${order.soNumber}`,
        meta: `${order.shop.name} · ${order.pieces} pieces`,
        segment: "picking",
      })),
    },
    {
      id: "deliver",
      label: "Deliveries to make",
      hint: "Ready to leave or out now",
      segment: "dispatch",
      items: tasks.deliveries.map((delivery) => ({
        id: delivery.id,
        title: `Deliver order ${delivery.salesOrder.soNumber}`,
        meta: `${delivery.shop.name} · ${delivery.pieces} pieces`,
        segment: "dispatch",
      })),
    },
    {
      id: "count",
      label: "Shelves to count",
      hint: "Counts given to you",
      segment: "stock-adjustments",
      items: tasks.counts.map((count) => ({
        id: count.id,
        title: `Count ${count.countNumber}`,
        meta: `${count.warehouse.name} · ${count.scopeCode ?? "whole warehouse"} · ${count.lineCount} lines`,
        segment: "stock-adjustments",
      })),
    },
  ];
}
