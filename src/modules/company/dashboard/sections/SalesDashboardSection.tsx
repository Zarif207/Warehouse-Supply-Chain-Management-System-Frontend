import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/money";
import { salesOrderStatusLabels } from "../../sales-orders/sales-order-status";
import type { TSalesDashboard } from "../dashboard.types";

type TSalesDashboardSectionProps = {
  data: TSalesDashboard;
  base: string;
};

// What a sales rep sees: this month's own figures and the orders still open.
export function SalesDashboardSection(props: TSalesDashboardSectionProps) {
  const { data, base } = props;
  // The server sends the month as 2026-12.
  const monthLabel = new Date(`${data.month}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 sm:grid-cols-3">
        <li>
          <StatCard
            label="Orders delivered"
            value={String(data.ordersDelivered)}
            hint={`This month · ${monthLabel}`}
            href={`${base}/sales-orders`}
          />
        </li>
        <li>
          <StatCard
            label="Sales this month"
            value={formatMoney(data.salesAmount)}
            hint="Delivered orders"
          />
        </li>
        <li>
          <StatCard
            label="Cash you still hold"
            value={formatMoney(data.uncollectedCash)}
            hint="Hand it in to a manager"
            href={`${base}/customers`}
            isProblem={Number(data.uncollectedCash) > 0}
          />
        </li>
      </ul>
      <Card>
        <CardHeader>
          <CardTitle>Open orders</CardTitle>
        </CardHeader>
        <CardContent className="pt-2">
          {data.openOrders.length === 0 ? (
            <p className="pt-4 text-body-sm text-muted">You have no open orders.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-hairline-soft">
              {data.openOrders.map((order) => (
                <li key={order.id}>
                  <Link
                    href={`${base}/sales-orders/${order.id}`}
                    prefetch={false}
                    className="flex items-center justify-between gap-4 py-4 hover:bg-surface-soft"
                  >
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-title-sm">
                        {order.soNumber} · {order.shop.name}
                      </span>
                      <span className="text-body-sm text-muted">
                        {salesOrderStatusLabels[order.status]} · {order.pieces} pieces
                      </span>
                    </span>
                    <span className="text-body-sm tabular-nums">
                      {formatMoney(order.totalAmount)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
