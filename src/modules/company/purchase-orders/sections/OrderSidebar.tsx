import { formatDate } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { getOrderDue, getOrderOwed, purchaseOrderStatusLabels } from "../purchase-order-status";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";

type TOrderSidebarProps = {
  order: TPurchaseOrderDetail;
};

export function OrderSidebar(props: TOrderSidebarProps) {
  const { order } = props;
  const contact = [order.supplier.email, order.supplier.phone].filter(Boolean).join(" · ");

  return (
    <aside className="flex flex-col gap-4">
      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">Supplier</h2>
        <div className="flex flex-col">
          <span className="text-title-sm">{order.supplier.name}</span>
          <span className="text-body-sm text-muted">{contact || "No contact saved"}</span>
        </div>
        <dl className="flex flex-col gap-2 text-body-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Owed for good pieces</dt>
            <dd className="tabular-nums">{formatMoney(getOrderOwed(order))}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Paid</dt>
            <dd className="tabular-nums">{formatMoney(order.paidAmount)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Due</dt>
            <dd className="tabular-nums text-title-sm">{formatMoney(getOrderDue(order))}</dd>
          </div>
        </dl>
        {order.supplierNote && (
          <p className="rounded-md bg-surface-soft p-3 text-body-sm">
            Supplier note: {order.supplierNote}
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
        <h2 className="text-title-md">History</h2>
        <ol className="flex flex-col gap-3">
          {[...order.statusHistory]
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
            .map((entry) => (
              <li key={entry.id} className="flex flex-col text-body-sm">
                <span>
                  <span className="text-title-sm">
                    {entry.changedBy?.name ??
                      (entry.changedBySupplierAccountId ? order.supplier.name : "System")}
                  </span>{" "}
                  moved it to {purchaseOrderStatusLabels[entry.toStatus]}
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
