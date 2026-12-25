import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { TimeLine, type TTimeLineStep } from "@/components/TimeLine";
import { formatDate, formatDayMonth } from "@/lib/formatDate";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";

// Supplier, place, day, maker and note.
export function OrderFacts(props: { order: TPurchaseOrderDetail; base: string }) {
  const { order, base } = props;
  const facts: [string, ReactNode][] = [
    [
      "Supplier",
      <Link key="supplier" href={`${base}/suppliers/${order.supplier.id}`} className="underline">
        {order.supplier.name}
      </Link>,
    ],
    ["Deliver to", `${order.warehouse.name} (${order.warehouse.code})`],
    [
      "Wanted by",
      order.requestedDeliveryDate ? formatDate(order.requestedDeliveryDate) : "No day asked",
    ],
    ["Made by", `${order.createdBy?.name ?? "StockFlow"}, ${formatDayMonth(order.createdAt)}`],
    ["Note", order.notes ?? "None"],
  ];

  return (
    <Panel className="p-5 sm:p-6">
      <h2 className="pb-3 text-title-md">Details</h2>
      <dl className="flex flex-col gap-3 text-body-sm">
        {facts.map(([label, value]) => (
          <div key={label} className="flex items-baseline justify-between gap-4">
            <dt className="shrink-0 text-muted">{label}</dt>
            <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

export function OrderHistory(props: { steps: TTimeLineStep[] }) {
  const { steps } = props;
  return (
    <Panel className="p-5 sm:p-6">
      <h2 className="pb-4 text-title-md">History</h2>
      <TimeLine label="History of this order" steps={steps} />
    </Panel>
  );
}
