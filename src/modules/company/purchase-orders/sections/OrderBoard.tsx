"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { TruckMark } from "@/components/art/TruckMark";
import { FilterChips } from "@/components/data-table/FilterChips";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import {
  orderDay,
  orderGroups,
  purchaseOrderStatusLabels,
  purchaseOrderTones,
} from "../purchase-order-status";
import type { TPurchaseOrderRow } from "../purchase-orders.types";
import { useOrdersByStatus } from "../services/purchase-orders.service.hooks";

import { OrderDecisionButtons, type TDecisionSelection } from "./OrderDecisionModal";
import { WarehouseMark } from "./WarehouseMark";

const CARDS_PER_STATUS = 10;

export const boardQuery = {
  search: "",
  supplierId: "",
  sort: "newest",
  page: 1,
  limit: CARDS_PER_STATUS,
} as const;

const trackWidths = ["w-1/4", "w-2/4", "w-3/4", "w-full"] as const;
const trackPositions = ["col-start-1", "col-start-2", "col-start-3", "col-start-4"] as const;

export function OrderBoard(props: {
  base: string;
  onDecision: (selection: TDecisionSelection) => void;
}) {
  const { base } = props;
  const byStatus = useOrdersByStatus(boardQuery);
  const [shown, setShown] = useState("");
  const groups = orderGroups.map((group) => {
    const parts = group.statuses.map((status) => byStatus[status]);
    return {
      group,
      rows: parts
        .flatMap((part) => part.rows)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, CARDS_PER_STATUS),
      total: parts.reduce((sum, part) => sum + part.total, 0),
      isPending: parts.some((part) => part.query.isPending),
      error: parts.find((part) => part.query.error)?.query.error,
    };
  });
  const all = Object.values(byStatus);
  const pending = all.some((part) => part.query.isPending);
  const error = all.find((part) => part.query.error)?.query.error;
  const total = all.reduce((sum, part) => sum + part.total, 0);
  const onWay = groups[2];
  // Only name a destination when the complete current group agrees.
  const warehouse =
    onWay.total > 0 &&
    onWay.rows.length === onWay.total &&
    onWay.rows.every((order) => order.warehouse.id === onWay.rows[0]?.warehouse.id)
      ? onWay.rows[0]?.warehouse.name
      : undefined;
  const rows = groups.flatMap((group, stage) =>
    group.rows.map((order) => ({ order, stage, groupKey: group.group.key })),
  );

  if (error) {
    return (
      <Panel>
        {isApiError(error) && error.kind === "forbidden" ? (
          <AccessDenied backHref={`${base}/receiving`} />
        ) : (
          <ErrorState error={error} onRetry={() => all.forEach((part) => part.query.refetch())} />
        )}
      </Panel>
    );
  }

  return (
    <Panel className="overflow-hidden border-0 shadow-card">
      <div className="bg-primary text-on-primary">
        <div className="flex items-end justify-between gap-5 px-5 pt-5 sm:px-6">
          <div className="pb-5">
            <p className="text-title-sm">On the way{warehouse ? ` to ${warehouse}` : ""}</p>
            <p className="flex items-baseline gap-2">
              <span className="text-5xl font-semibold tabular-nums">
                {pending ? "…" : formatCount(onWay.total)}
              </span>
              <span className="text-title-sm">of {pending ? "…" : formatCount(total)} orders</span>
            </p>
          </div>
          <div className="hidden items-end gap-4 sm:flex" aria-hidden="true">
            {onWay.rows.slice(0, 3).map((order) => (
              <TruckMark
                key={order.id}
                first="fill-canvas"
                second="fill-ink"
                wheel="stroke-ink"
                className="w-24"
              />
            ))}
            <WarehouseMark name={warehouse} />
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <div className="px-4 py-2 md:hidden">
        <FilterChips
          label="Which orders"
          value={shown}
          onChange={setShown}
          chips={[
            { value: "", label: "All" },
            ...groups.map(({ group, total, isPending }) => ({
              value: group.key,
              label: group.label,
              count: isPending ? undefined : total,
            })),
          ]}
        />
      </div>
      <div className="hidden grid-cols-12 border-b border-hairline-soft px-5 py-3 text-caption-sm md:grid">
        <span className="col-span-3 text-muted">Order</span>
        <div className="col-span-7 grid grid-cols-4 text-center">
          {groups.map(({ group, total, isPending }) => (
            <span key={group.key} className="font-semibold">
              {group.label}{" "}
              <span className="ml-1 font-normal text-muted">{isPending ? "" : total}</span>
            </span>
          ))}
        </div>
      </div>
      <SmoothResizeWrapper>
        <CustomSuspense
          isLoading={pending}
          fallback={
            <div className="space-y-3 p-4">
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
              <Skeleton className="h-24" />
            </div>
          }
        >
          <NoResultFoundWrapper
            data={rows}
            fallback={
              <EmptyState
                art="/website/approvals.svg"
                title={total ? "No active orders" : "No orders yet"}
                description={total ? "Open drafts in the list." : "Order your first goods."}
                action={
                  <BaseButton asChild>
                    <Link
                      href={
                        total
                          ? `${base}/purchase-orders?view=list&tab=draft`
                          : `${base}/purchase-orders/new`
                      }
                    >
                      {total ? "See drafts" : "New purchase order"}
                    </Link>
                  </BaseButton>
                }
              />
            }
          >
            <ul>
              {rows.map(({ order, stage, groupKey }) => (
                <li
                  key={order.id}
                  className={cn(
                    "border-b border-hairline-soft last:border-b-0",
                    shown && shown !== groupKey && "max-md:hidden",
                    order.status === "WAITING_FOR_APPROVAL" && "bg-primary-soft",
                  )}
                >
                  <OrderRow order={order} base={base} stage={stage} />
                  {order.status === "WAITING_FOR_APPROVAL" ? (
                    <div className="px-5 pb-3">
                      <OrderDecisionButtons order={order} onDecision={props.onDecision} />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      </SmoothResizeWrapper>
      <div className="flex flex-wrap justify-end gap-2 p-3">
        {groups
          .filter((group) => group.total > group.rows.length)
          .map(({ group, total }) => (
            <BaseButton key={group.key} size="sm" variant="secondary" asChild>
              <Link href={`${base}/purchase-orders?view=list&tab=${group.key}`}>
                See all {total} {group.label.toLowerCase()}
              </Link>
            </BaseButton>
          ))}
      </div>
    </Panel>
  );
}

function OrderRow(props: { order: TPurchaseOrderRow; base: string; stage: number }) {
  const { order, base, stage } = props;
  const tone = toneOf(order.supplier.name);
  const promised = orderDay(order);
  const isComing = order.status === "ACCEPTED" || order.status === "PARTLY_RECEIVED";
  const wanted = order.requestedDeliveryDate
    ? `Wanted ${formatDayMonth(order.requestedDeliveryDate)}`
    : "No date yet";
  const day = promised
    ? isComing && !promised.isLate
      ? `Arrives ${promised.text}`
      : promised.text
    : wanted;
  return (
    <Link
      href={`${base}/purchase-orders/${order.id}`}
      className="grid min-h-24 items-center gap-4 px-5 py-4 hover:bg-surface-soft md:grid-cols-12"
    >
      <div className="flex min-w-0 items-center gap-3 md:col-span-3">
        <Avatar name={order.supplier.name} className={cn("size-9", tone.ground, tone.art)} />
        <div className="min-w-0">
          <p className="text-body-sm">
            <span className="font-semibold">{order.poNumber}</span>{" "}
            <span className="text-muted">{order.supplier.name}</span>
          </p>
          <p className="text-caption-sm text-muted">
            {formatMoney(order.totalAmount)}, {formatCount(order.piecesOrdered)} pieces
          </p>
        </div>
      </div>
      <div className="relative hidden h-16 grid-cols-4 items-center pb-3 md:col-span-7 md:grid">
        <div className={cn("flex justify-center", trackPositions[stage])}>
          {stage === 2 ? (
            <TruckMark first="fill-primary" second="fill-ink" wheel="stroke-ink" className="w-18" />
          ) : (
            <span className="text-caption-sm text-muted">
              {order.lineCount} {order.lineCount === 1 ? "product" : "products"}
            </span>
          )}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-hairline-soft">
          <div className={cn("h-full bg-primary/40", trackWidths[stage])} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 text-caption-sm md:col-span-2">
        <div className="min-w-0">
          <p className={cn(promised?.isLate && "text-error-strong")}>{day}</p>
          <span className={cn(stage === 2 && order.status !== "PARTLY_RECEIVED" && "md:hidden")}>
            <StatusPill tone={purchaseOrderTones[order.status]}>
              {purchaseOrderStatusLabels[order.status]}
            </StatusPill>
          </span>
        </div>
        <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
      </div>
    </Link>
  );
}
