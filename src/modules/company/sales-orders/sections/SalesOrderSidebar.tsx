import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { getPaymentLabel, salesOrderStatusLabels } from "../sales-order-status";
import type { TSalesOrderDetail, TSalesOrderStatus } from "../sales-orders.types";

type TSalesOrderSidebarProps = {
  order: TSalesOrderDetail;
};

export function SalesOrderSidebar(props: TSalesOrderSidebarProps) {
  const { order } = props;
  const reserved = ["CONFIRMED", "PICKING", "PACKED"].includes(order.status);
  const held = order.items.reduce(
    (sum, line) => sum + line.reservations.reduce((inner, item) => inner + item.quantity, 0),
    0,
  );

  return (
    <aside className="flex flex-col gap-4">
      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Customer</h2>
        <div className="flex flex-col">
          <span className="text-title-sm">{order.shop.name}</span>
          <span className="text-body-sm text-muted">
            {order.deliveryAddress ?? order.shop.address}
          </span>
          <span className="text-body-sm text-muted">
            {[order.shop.contactPerson, order.shop.phone].filter(Boolean).join(" · ")}
          </span>
        </div>
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Payment</dt>
            <dd>{getPaymentLabel(order)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Paid so far</dt>
            <dd className="tabular-nums">{formatMoney(order.amountPaid)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Shop due · credit limit</dt>
            <dd className="tabular-nums">
              {formatMoney(order.shop.due)} · {formatMoney(order.shop.creditLimit)}
            </dd>
          </div>
        </dl>
      </section>
      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Reservation</h2>
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Units held</dt>
            <dd className="tabular-nums">{formatCount(reserved ? held : 0)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Held until</dt>
            <dd>{reserved ? "The goods leave" : "Nothing is held"}</dd>
          </div>
        </dl>
        <p className="text-body-sm text-muted">
          If a reserved batch expires or is blocked first, the next batch by expiry is reserved
          instead. Cancelling the order releases everything.
        </p>
      </section>
      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">History</h2>
        <ol className="flex flex-col gap-3">
          {[...order.statusHistory]
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
            .map((entry) => (
              <li key={entry.id} className="flex flex-col text-body-sm">
                <span>
                  <span className="text-title-sm">{entry.changedBy?.name ?? "System"}</span> moved
                  it to{" "}
                  {salesOrderStatusLabels[entry.toStatus as TSalesOrderStatus] ?? entry.toStatus}
                  {entry.reason && `: ${entry.reason}`}
                </span>
                <span className="text-muted">{formatDate(entry.createdAt.slice(0, 10))}</span>
              </li>
            ))}
        </ol>
      </section>
    </aside>
  );
}
