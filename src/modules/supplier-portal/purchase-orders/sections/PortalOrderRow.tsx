import { CalendarDays } from "lucide-react";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import type { TPortalAnswerChoice } from "./PortalAnswerModal";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { piecesOf, portalDayText } from "../../portal-orders";
import type { TPortalOrder } from "../../portal.types";
import { ProductArt } from "../../ProductArt";
import { OrderSteps } from "./OrderSteps";

// One order with where it is now (18.3).
export function PortalOrderRow(props: {
  order: TPortalOrder;
  today: string;
  onAnswer: (choice: TPortalAnswerChoice) => void;
}) {
  const { order, today } = props;
  const isAsking = order.status === "APPROVED";
  const dayText = portalDayText(order, today);
  const href = `/portal/purchase-orders/${order.id}`;

  return (
    <li>
      <Panel className={cn("flex flex-col gap-5 p-5 sm:p-7", isAsking && "bg-primary-soft")}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex w-full min-w-0 flex-wrap items-start gap-5 xl:w-auto xl:flex-1">
            <div className="order-2 flex flex-wrap gap-4">
              {order.items.slice(0, 3).map((line) => (
                <div key={line.id} className="flex items-center gap-2">
                  <ProductArt name={line.product.name} />
                  <div>
                    <p className="font-semibold">{formatCount(line.quantityOrdered)}</p>
                    <p className="text-caption-sm text-muted">{line.product.name}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="min-w-28">
              <h2 className="text-display-sm break-words">{order.poNumber}</h2>
              <p className="text-body-sm text-muted">{formatCount(piecesOf(order))} pieces</p>
            </div>
          </div>
          <div className="flex w-full flex-wrap items-center justify-between gap-3 xl:w-auto xl:justify-end xl:gap-5">
            <div className="xl:text-right">
              <p className="text-display-sm tabular-nums">{formatMoney(order.totalAmount)}</p>
              <ShowIf condition={dayText !== ""}>
                <p className="flex items-center gap-1.5 text-body-sm text-muted xl:justify-end">
                  <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                  {dayText}
                </p>
              </ShowIf>
            </div>
            {isAsking ? (
              <div className="ml-auto flex gap-2">
                <BaseButton variant="secondary" onClick={() => props.onAnswer("no")}>
                  Say no
                </BaseButton>
                <BaseButton onClick={() => props.onAnswer("yes")}>Say yes</BaseButton>
              </div>
            ) : (
              <BaseButton asChild variant="secondary" className="ml-auto w-28">
                <Link href={href}>Open</Link>
              </BaseButton>
            )}
          </div>
        </div>
        <OrderSteps order={order} className="min-w-0 sm:pt-16" />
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
