import type { ReactNode } from "react";
import { Link } from "@/components/navigation/Link";
import { StatCard } from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatMoney } from "@/lib/money";
import { canChangeDate, formatOrderDate, getExpectedDate, needsAnswer } from "../../portal-orders";
import type { TPortalDashboard, TPortalOrder } from "../../portal.types";
import { usePortalOrders } from "../../services/portal.service.hooks";

type TPortalDashboardSectionProps = {
  dashboard: TPortalDashboard;
};

export function PortalDashboardSection(props: TPortalDashboardSectionProps) {
  const { dashboard } = props;
  const toAnswerQuery = usePortalOrders("APPROVED");
  const upcomingQuery = usePortalOrders("ACCEPTED");
  const toAnswer = toAnswerQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const upcoming = (upcomingQuery.data?.pages.flatMap((page) => page.data) ?? []).filter(
    canChangeDate,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="New orders"
          value={String(dashboard.newOrders)}
          hint={
            dashboard.newOrders === 0 ? "Nothing waits for your answer" : "Waiting for your answer"
          }
          href="/portal/purchase-orders?status=APPROVED"
          isProblem={dashboard.newOrders > 0}
        />
        <StatCard
          label="Accepted orders"
          value={String(dashboard.acceptedOrders)}
          hint="Goods are on their way"
          href="/portal/purchase-orders?status=ACCEPTED"
        />
        <StatCard
          label="Payments due to you"
          value={formatMoney(dashboard.due)}
          hint="Good pieces, minus debit notes and payments"
          href="/portal/payments"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="answer-heading">
          <h2 id="answer-heading" className="text-title-md">
            Orders waiting for your answer
          </h2>
          {toAnswerQuery.isPending ? (
            <Skeleton className="h-32 w-full" />
          ) : toAnswer.length === 0 ? (
            <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
              You have answered every order.
            </p>
          ) : (
            <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
              {toAnswer.filter(needsAnswer).map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  detail={`asked for ${formatOrderDate(order.requestedDeliveryDate)}`}
                >
                  <Badge variant="primary">Answer now</Badge>
                </OrderRow>
              ))}
            </ul>
          )}
        </section>

        <section className="flex min-w-0 flex-col gap-3" aria-labelledby="delivery-heading">
          <h2 id="delivery-heading" className="text-title-md">
            Upcoming delivery dates
          </h2>
          {upcomingQuery.isPending ? (
            <Skeleton className="h-32 w-full" />
          ) : upcoming.length === 0 ? (
            <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
              No accepted order is waiting for goods.
            </p>
          ) : (
            <ul className="divide-y divide-hairline rounded-md border border-hairline bg-canvas">
              {[...upcoming]
                .sort((a, b) => (getExpectedDate(a) ?? "").localeCompare(getExpectedDate(b) ?? ""))
                .map((order) => (
                  <OrderRow key={order.id} order={order} detail={`to ${order.deliverTo.name}`}>
                    <span className="tabular-nums text-body-sm">
                      {formatOrderDate(getExpectedDate(order))}
                    </span>
                  </OrderRow>
                ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

type TOrderRowProps = {
  order: TPortalOrder;
  detail: string;
  children: ReactNode;
};

function OrderRow(props: TOrderRowProps) {
  const { order, detail, children } = props;

  return (
    <li className="flex items-center justify-between gap-3 p-4">
      <div className="flex min-w-0 flex-col">
        <Link
          href={`/portal/purchase-orders/${order.id}`}
          className="text-title-sm hover:underline"
        >
          {order.poNumber}
        </Link>
        <span className="text-body-sm text-muted">{detail}</span>
      </div>
      {children}
    </li>
  );
}
