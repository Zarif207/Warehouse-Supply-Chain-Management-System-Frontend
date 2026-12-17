import { formatBdt } from "@/lib/formatNumber";
import { getOrderOwed } from "../purchase-order-status";
import type { TPurchaseOrder } from "../purchase-orders.types";

type TOrderSidebarProps = {
  order: TPurchaseOrder;
};

export function OrderSidebar(props: TOrderSidebarProps) {
  const { order } = props;
  const owed = getOrderOwed(order);

  return (
    <aside className="flex flex-col gap-4">
      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Supplier</h2>
        <div className="flex flex-col">
          <span className="text-title-sm">{order.supplierName}</span>
          <span className="text-body-sm text-muted">
            {[order.supplierEmail, order.supplierPhone].filter(Boolean).join(" · ") ||
              "No contact saved"}
          </span>
        </div>
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Owed for good pieces</dt>
            <dd className="tabular-nums">{formatBdt(owed)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Paid</dt>
            <dd className="tabular-nums">{formatBdt(order.paid)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Due</dt>
            <dd className="tabular-nums text-title-sm">
              {formatBdt(Math.max(owed - order.paid, 0))}
            </dd>
          </div>
        </dl>
      </section>

      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Activity</h2>
        <ol className="flex flex-col gap-3">
          {order.activity.map((entry) => (
            <li key={entry.id} className="flex flex-col text-body-sm">
              <span>
                <span className="text-title-sm">{entry.actor}</span> {entry.text}
              </span>
              <span className="text-muted">{entry.at}</span>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}
