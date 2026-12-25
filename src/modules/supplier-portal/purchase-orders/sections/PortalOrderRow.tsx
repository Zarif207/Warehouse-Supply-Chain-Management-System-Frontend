import { CalendarDays } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { piecesOf, portalDayText } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { ProductArt } from "../../ProductArt";
import { OrderSteps } from "./OrderSteps";

// One order with where it is now (18.3).
export function PortalOrderRow(props: { order: TPortalOrder; today: string }) {
  const { order, today } = props;
  const isAsking = order.status === "APPROVED";
  const dayText = portalDayText(order, today);
  const href = `/portal/purchase-orders/${order.id}`;

  return (
    <li>
      <Panel
        className={cn(
          "flex flex-col gap-5 p-5 xl:flex-row xl:items-center",
          isAsking && "border-primary",
        )}
      >
        <div className="flex min-w-0 items-center gap-4 xl:w-80 xl:shrink-0">
          <div className="flex w-40 shrink-0 gap-2 max-sm:hidden">
            {order.items.slice(0, 3).map((line) => (
              <ProductArt key={line.id} name={line.product.name} />
            ))}
          </div>
          <div className="min-w-0">
            <h2 className="text-display-sm break-words">{order.poNumber}</h2>
            <p className="text-body-sm text-muted">{formatCount(piecesOf(order))} pieces</p>
          </div>
        </div>
        <OrderSteps order={order} className="min-w-0 xl:flex-1" />
        <div className="flex items-center justify-between gap-5 xl:w-72 xl:shrink-0 xl:justify-end">
          <div className="xl:text-right">
            <p className="text-display-sm tabular-nums">{formatMoney(order.totalAmount)}</p>
            <ShowIf condition={dayText !== ""}>
              <p className="flex items-center gap-1.5 text-body-sm text-muted xl:justify-end">
                <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                {dayText}
              </p>
            </ShowIf>
          </div>
          <Button asChild variant={isAsking ? "primary" : "secondary"} className="w-28">
            <Link href={href} aria-label={`${isAsking ? "Answer" : "Open"} ${order.poNumber}`}>
              {isAsking ? "Answer" : "Open"}
            </Link>
          </Button>
        </div>
      </Panel>
    </li>
  );
}

export function OrderRowsSkeleton(props: { rows?: number }) {
  const { rows = 4 } = props;
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading orders">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-44 w-full rounded-md xl:h-28" />
      ))}
    </div>
  );
}
