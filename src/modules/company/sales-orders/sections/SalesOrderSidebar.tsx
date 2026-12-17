import { formatBdt, formatCount } from "@/lib/formatNumber";
import { getOrderUnits, isReserved } from "../sales-order-status";
import type { TSalesOrder } from "../sales-orders.types";

type TSalesOrderSidebarProps = {
  order: TSalesOrder;
};

export function SalesOrderSidebar(props: TSalesOrderSidebarProps) {
  const { order } = props;
  const reserved = isReserved(order.status);

  return (
    <aside className="flex flex-col gap-4">
      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Customer</h2>
        <div className="flex flex-col">
          <span className="text-title-sm">{order.shopName}</span>
          <span className="text-body-sm text-muted">{order.shopAddress}</span>
          <span className="text-body-sm text-muted">{order.shopContact}</span>
        </div>
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Payment</dt>
            <dd>{order.isPaid ? "Paid" : "Unpaid"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Shop due · credit limit</dt>
            <dd className="tabular-nums">
              {formatBdt(order.shopDue)} · {formatBdt(order.creditLimit)}
            </dd>
          </div>
        </dl>
      </section>

      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Reservation</h2>
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Units held</dt>
            <dd className="tabular-nums">{reserved ? formatCount(getOrderUnits(order)) : 0}</dd>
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
