import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { StatusPill } from "@/components/status/StatusPill";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatWeekday } from "@/lib/formatDate";
import { formatMoney } from "@/lib/money";
import { OrderLines } from "../../OrderLines";
import { portalPill } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";

// Lines shown here; the order's own page lists all of them.
const LINES = 3;

type TOpenOrderProps = {
  order?: TPortalOrder;
  companyName: string;
  // No order at all yet.
  hasNone: boolean;
};

// The order that waits longest for an answer (18.2).
export function OpenOrder(props: TOpenOrderProps) {
  const { order, companyName, hasNone } = props;

  if (!order) {
    return (
      <Panel>
        {hasNone ? (
          <EmptyState
            art="/website/approvals.svg"
            title="No orders yet"
            description={`${companyName} can send you one at any time.`}
          />
        ) : (
          <EmptyState
            art="/website/approvals.svg"
            title="Nothing waits for your answer"
            description="A new order from them shows here."
          />
        )}
      </Panel>
    );
  }

  const pill = portalPill(order);
  const href = `/portal/purchase-orders/${order.id}`;
  const more = order.items.length - LINES;

  return (
    <Panel className="flex flex-col gap-4 px-4 py-6 sm:px-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-display-lg">{order.poNumber}</h2>
            <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
          </div>
          <p className="text-body-sm text-muted">
            {order.requestedDeliveryDate
              ? `${companyName} wants this by ${formatWeekday(order.requestedDeliveryDate)}`
              : `${companyName} asked for no day`}
          </p>
        </div>
        <p className="text-display-md tabular-nums">{formatMoney(order.totalAmount)}</p>
      </div>
      <OrderLines items={order.items.slice(0, LINES)} />
      <ShowIf condition={more > 0}>
        <Link href={href} className="w-fit text-body-sm underline underline-offset-4">
          And {more} more {more === 1 ? "product" : "products"}
        </Link>
      </ShowIf>
      <div className="flex flex-col gap-4 border-t border-hairline-soft pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body-sm text-muted">{order.deliverTo.address ?? order.deliverTo.name}</p>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Button asChild variant="secondary">
            <Link href={`${href}?answer=no`}>Say no</Link>
          </Button>
          <Button asChild>
            <Link href={`${href}?answer=yes`}>Say yes</Link>
          </Button>
        </div>
      </div>
    </Panel>
  );
}

export function OpenOrderSkeleton() {
  return <Skeleton className="h-96 w-full rounded-md" />;
}
