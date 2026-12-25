"use client";

import { Check, Store, Truck, Warehouse, X } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar } from "@/components/Avatar";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatClock, formatMoment } from "@/lib/formatDate";
import { failureReasons, formatTimeOnRoad } from "../delivery-words";
import type { TDeliveryAttempt, TSalesOrderDetail } from "../sales-orders.types";
import { useDeliveryAttempts } from "../services/sales-orders.service.hooks";

const waiting: Partial<Record<TSalesOrderDetail["status"], string>> = {
  CONFIRMED: "The goods are held. They wait to be picked.",
  PICKING: "The goods are being picked.",
  PACKED: "The goods are packed and wait to leave.",
  CANCELLED: "This order was cancelled.",
};

// The left side of 13.5: who brought it and how long it took, over a drawn map.
export function DeliveryMap(props: { order: TSalesOrderDetail }) {
  const { order } = props;
  const attempts = useDeliveryAttempts(order.id);
  const list = attempts.data ?? [];
  const latest = list.at(-1);
  const failed = list.filter((attempt) => attempt.status === "FAILED");
  // A person who may not read deliveries still sees the order; only this side stays quiet.
  const isDenied = isApiError(attempts.error) && attempts.error.kind === "forbidden";

  if (attempts.error) {
    return (
      <Panel>
        {isDenied ? (
          <EmptyState icon={Truck} title="The road is not shown to you" />
        ) : (
          <ErrorState error={attempts.error} onRetry={() => attempts.refetch()} />
        )}
      </Panel>
    );
  }

  return (
    <CustomSuspense
      isLoading={attempts.isPending}
      fallback={<Skeleton className="h-50 rounded-md lg:h-160" />}
    >
      <div className="flex flex-col gap-3">
        {latest?.dispatchedAt ? (
          <RoadMap order={order} attempt={latest} />
        ) : (
          <Panel>
            <EmptyState
              icon={Truck}
              title={order.status === "CANCELLED" ? "Nothing was sent" : "Not on the road yet"}
              description={waiting[order.status]}
            />
          </Panel>
        )}
        <ShowIf condition={failed.length > 0}>
          <Panel className="p-5">
            <h2 className="text-title-md">Tries that did not work</h2>
            <ul className="flex flex-col">
              {failed.map((attempt) => (
                <li
                  key={attempt.id}
                  className="border-t border-hairline-soft py-3 first:border-t-0"
                >
                  <p className="text-title-sm font-semibold">
                    Try {attempt.attemptNo}:{" "}
                    {failureReasons[attempt.failureReason ?? ""] ?? "Not delivered"}
                  </p>
                  <p className="text-body-sm text-muted">
                    {[
                      attempt.assignedTo?.name,
                      attempt.completedAt ? formatMoment(attempt.completedAt) : "",
                      attempt.note,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </ShowIf>
      </div>
    </CustomSuspense>
  );
}

// A drawing, not a real map: the warehouse, the road and the shop.
function RoadMap(props: { order: TSalesOrderDetail; attempt: TDeliveryAttempt }) {
  const { order, attempt } = props;
  const { dispatchedAt, completedAt, status, assignedTo } = attempt;
  const isDone = status === "DELIVERED" || status === "PARTLY_DELIVERED";
  const isFailed = status === "FAILED";
  const Mark = isDone ? Check : isFailed ? X : Store;

  return (
    <div className="relative flex flex-col gap-3">
      <div className="h-50 overflow-hidden rounded-md border border-hairline lg:h-160">
        <svg
          viewBox="0 0 800 800"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label={`Drawing of the road from ${order.warehouse.name} to ${order.shop.name}`}
          className="size-full bg-surface-strong"
        >
          <g className="fill-success-soft">
            <ellipse cx="410" cy="110" rx="120" ry="110" />
            <ellipse cx="680" cy="640" rx="60" ry="55" />
          </g>
          <path
            d="M720 250c60 80-20 150 30 240s90 110 80 180M-20 560c90 40 80 160 160 260"
            fill="none"
            strokeWidth="34"
            strokeLinecap="round"
            className="stroke-info-soft"
          />
          <g fill="none" strokeLinecap="round" className="stroke-canvas">
            <path
              d="M-20 160 620 690 700 830M560 -20 500 440 640 830M-20 500C220 420 420 520 520 540s220-10 300-30"
              strokeWidth="28"
            />
            <path
              d="M200 230c200-60 420-30 620-30M50 650c240-80 420-10 760 0M140 380c180 40 250 90 330 120"
              strokeWidth="14"
            />
          </g>
          <path
            d="M220 260C300 320 420 450 560 510"
            fill="none"
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray="0 24"
            className="stroke-ink"
          />
          <g transform="translate(524 474)">
            <rect
              width="72"
              height="72"
              rx="16"
              strokeWidth="6"
              className="fill-ink stroke-canvas"
            />
            <Warehouse x="16" y="16" width="40" height="40" className="text-canvas" />
          </g>
          <g transform="translate(220 260)">
            <circle
              r="46"
              strokeWidth="7"
              className={cn(
                "stroke-canvas",
                isDone ? "fill-success" : isFailed ? "fill-danger" : "fill-primary",
              )}
            />
            <Mark x="-24" y="-24" width="48" height="48" className="text-canvas" />
          </g>
          <g textAnchor="middle" className="fill-muted text-title-md">
            <text x="560" y="590">
              {order.warehouse.name}
            </text>
            <text x="220" y="340">
              {order.shop.area ?? order.shop.name}
            </text>
          </g>
        </svg>
      </div>

      <Box className="lg:absolute lg:top-5 lg:left-5">
        <p className="text-body-sm text-muted">{completedAt ? "On the road" : "Left at"}</p>
        <p className="text-display-sm">
          {completedAt ? formatTimeOnRoad(dispatchedAt ?? completedAt, completedAt) : null}
          {!completedAt && dispatchedAt ? formatClock(dispatchedAt) : null}
        </p>
      </Box>
      <ShowIf condition={!!assignedTo}>
        <Box className="flex items-center gap-3 lg:absolute lg:bottom-5 lg:left-5">
          <Avatar name={assignedTo?.name ?? ""} className="size-11" />
          <div>
            <p className="text-title-sm font-semibold">
              {assignedTo?.name} {completedAt ? "took it there" : "is bringing it"}
            </p>
            <p className="text-body-sm text-muted">
              {dispatchedAt ? `Left at ${formatClock(dispatchedAt)}` : ""}
              {completedAt ? `, there at ${formatClock(completedAt)}` : ""}
            </p>
          </div>
        </Box>
      </ShowIf>
    </div>
  );
}

function Box(props: { className: string; children: ReactNode }) {
  const { className, children } = props;
  return (
    <div
      className={cn(
        "rounded-md border border-hairline bg-canvas px-5 py-3 lg:shadow-float",
        className,
      )}
    >
      {children}
    </div>
  );
}
