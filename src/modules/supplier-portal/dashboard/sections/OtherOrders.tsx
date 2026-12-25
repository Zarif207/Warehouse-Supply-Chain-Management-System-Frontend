import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { todayInDhaka } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { portalDayText, portalPill } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";

export function OtherOrders(props: { orders: TPortalOrder[] }) {
  const { orders } = props;
  const today = todayInDhaka();

  return (
    <Panel className="flex flex-col gap-2 px-5 py-5">
      <h2 className="text-title-md">Your other orders</h2>
      <NoResultFoundWrapper
        data={orders}
        fallback={<p className="py-4 text-body-sm text-muted">No other order yet.</p>}
      >
        <ul className="divide-y divide-hairline-soft">
          {orders.map((order) => {
            const pill = portalPill(order);
            return (
              <li key={order.id}>
                <Link
                  href={`/portal/purchase-orders/${order.id}`}
                  className="flex items-start justify-between gap-3 rounded-xs py-4 hover:bg-surface-soft"
                >
                  <span className="flex min-w-0 flex-col gap-2">
                    <span className="text-title-sm">{order.poNumber}</span>
                    <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
                  </span>
                  <span className="flex shrink-0 flex-col items-end">
                    <span className="text-title-sm font-semibold tabular-nums">
                      {formatMoney(order.totalAmount)}
                    </span>
                    <span className="text-body-sm text-muted">{portalDayText(order, today)}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </NoResultFoundWrapper>
    </Panel>
  );
}

export function OtherOrdersSkeleton() {
  return <Skeleton className="h-72 w-full rounded-md" />;
}
