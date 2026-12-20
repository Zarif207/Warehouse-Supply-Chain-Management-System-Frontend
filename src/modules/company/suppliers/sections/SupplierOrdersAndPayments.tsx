import { Link } from "@/components/navigation/Link";
import { formatDate } from "@/lib/formatDate";
import { formatBdt } from "@/lib/formatNumber";
import { getOrderTotal } from "@/modules/company/purchase-orders/purchase-order-status";
import { PurchaseOrderStatusBadge } from "@/modules/company/purchase-orders/sections/PurchaseOrderStatusBadge";
import type { TPurchaseOrder } from "@/modules/company/purchase-orders/purchase-orders.types";
import { formatMoney } from "@/lib/money";
import { type TSupplierPayment, paymentMethodLabels } from "../suppliers.types";

type TSupplierOrdersAndPaymentsProps = {
  orders: TPurchaseOrder[];
  payments: TSupplierPayment[];
  companySlug: string;
};

export function SupplierOrdersAndPayments(props: TSupplierOrdersAndPaymentsProps) {
  const { orders, payments, companySlug } = props;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <section className="flex min-w-0 flex-col gap-3" aria-labelledby="orders-heading">
        <h2 id="orders-heading" className="text-title-md">
          Purchase orders
        </h2>
        {orders.length === 0 ? (
          <p className="rounded-md border border-hairline p-6 text-body-sm text-muted">
            No purchase orders for this supplier yet.
          </p>
        ) : (
          <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
            {orders.map((order) => (
              <li key={order.id} className="flex items-center justify-between gap-3 p-4">
                <div className="flex min-w-0 flex-col">
                  <Link
                    href={`/workspace/${companySlug}/purchase-orders/${order.id}`}
                    className="text-title-sm hover:underline"
                  >
                    {order.number}
                  </Link>
                  <span className="text-body-sm text-muted">
                    {formatBdt(getOrderTotal(order))} · expected {formatDate(order.expectedOn)}
                  </span>
                </div>
                <PurchaseOrderStatusBadge status={order.status} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="flex min-w-0 flex-col gap-3" aria-labelledby="payments-heading">
        <h2 id="payments-heading" className="text-title-md">
          Payments
        </h2>
        {payments.length === 0 ? (
          <p className="rounded-md border border-hairline p-6 text-body-sm text-muted">
            Nothing has been paid to this supplier yet.
          </p>
        ) : (
          <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
            {payments.map((payment) => (
              <li
                key={payment.id}
                className="flex items-center justify-between gap-3 p-4 text-body-sm"
              >
                <span className="flex min-w-0 flex-col">
                  <span>
                    {formatDate(payment.paidOn)} · {paymentMethodLabels[payment.method]} · by{" "}
                    {payment.recordedBy.name}
                    {payment.reversesPaymentId ? " · reversal" : ""}
                  </span>
                  {payment.reference && <span className="text-muted">{payment.reference}</span>}
                </span>
                <strong className="tabular-nums">{formatMoney(payment.amount)}</strong>
              </li>
            ))}
          </ul>
        )}
        <p className="text-body-sm text-muted">
          Payments cannot be edited or deleted. A mistake is fixed with a new entry.
        </p>
      </section>
    </div>
  );
}
