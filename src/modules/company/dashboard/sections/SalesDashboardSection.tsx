import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatMoney } from "@/lib/money";
import { salesOrderStatusLabels } from "../../sales-orders/sales-order-status";
import type { TStaffDashboard } from "../dashboard.types";

type TSalesDashboardSectionProps = {
  data: TStaffDashboard;
  base: string;
};

// What staff who sell see: the open work in their warehouses and their own open orders.
export function SalesDashboardSection(props: TSalesDashboardSectionProps) {
  const { data, base } = props;
  const { counts } = data;
  const cards = [
    {
      label: "Goods to receive",
      value: counts.goodsToReceive,
      hint: "Waiting at the dock",
      segment: "receiving",
    },
    {
      label: "Orders to pick",
      value: counts.ordersToPick,
      hint: "In your warehouses",
      segment: "picking",
    },
    {
      label: "Your deliveries",
      value: counts.myDeliveries,
      hint: "Not finished yet",
      segment: "dispatch",
    },
    {
      label: "Your open orders",
      value: counts.myOpenSalesOrders,
      hint: "Not delivered yet",
      segment: "sales-orders",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <li key={card.segment}>
            <StatCard
              label={card.label}
              value={String(card.value)}
              hint={card.hint}
              href={`${base}/${card.segment}`}
            />
          </li>
        ))}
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
