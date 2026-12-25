"use client";

import { useState } from "react";
import { Avatar } from "@/components/Avatar";
import { FilterChips } from "@/components/data-table/FilterChips";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { StatusPill } from "@/components/status/StatusPill";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import {
  orderDay,
  orderGroups,
  purchaseOrderStatusLabels,
  purchaseOrderTones,
  type TOrderGroup,
} from "../purchase-order-status";
import type { TPurchaseOrderRow, TPurchaseOrderStatus } from "../purchase-orders.types";
import { useOrdersByStatus } from "../services/purchase-orders.service.hooks";

// How many cards a column shows before it points to the list.
const CARDS_PER_STATUS = 10;

const boardQuery = {
  search: "",
  supplierId: "",
  sort: "newest",
  page: 1,
  limit: CARDS_PER_STATUS,
} as const;

// Statuses whose card names itself; the others are named by their column.
const named: TPurchaseOrderStatus[] = ["PARTLY_RECEIVED", "DECLINED", "CLOSED", "CANCELLED"];

export function OrderBoard(props: { base: string }) {
  const { base } = props;
  const byStatus = useOrdersByStatus(boardQuery);
  const [shown, setShown] = useState<TOrderGroup["key"]>("waiting");
  const drafts = byStatus.DRAFT.total;

  const columns = orderGroups.map((group) => {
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
      retry: () => parts.forEach((part) => part.query.error && part.query.refetch()),
    };
  });
  // Every column asks the same right, so one refusal speaks for the whole board.
  if (columns.some((column) => isApiError(column.error) && column.error.kind === "forbidden")) {
    return (
      <Panel>
        <AccessDenied backHref={`${base}/receiving`} />
      </Panel>
    );
  }

  const isEmpty =
    drafts === 0 &&
    !byStatus.DRAFT.query.isPending &&
    columns.every((column) => !column.isPending && !column.error && column.total === 0);

  if (isEmpty) {
    return (
      <Panel>
        <EmptyState
          art="/website/approvals.svg"
          title="No orders yet"
          description="Order your first goods."
          action={
            <Button asChild>
              <Link href={`${base}/purchase-orders/new`}>New purchase order</Link>
            </Button>
          }
        />
      </Panel>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <ShowIf condition={drafts > 0}>
        <Link
          href={`${base}/purchase-orders?view=list&tab=draft`}
          prefetch={false}
          className="flex h-10 w-fit items-center gap-2 rounded-full border border-hairline bg-canvas px-4 text-caption hover:border-ink"
        >
          Drafts
          <span className="text-muted tabular-nums">{drafts}</span>
        </Link>
      </ShowIf>
      <Panel className="px-3 py-2 md:hidden">
        <FilterChips
          label="Which orders"
          value={shown}
          onChange={(value) => setShown(value as TOrderGroup["key"])}
          chips={columns.map((column) => ({
            value: column.group.key,
            label: column.group.label,
            count: column.isPending ? undefined : column.total,
          }))}
        />
      </Panel>
      <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((column) => (
          <section
            key={column.group.key}
            aria-label={column.group.label}
            className={cn(
              "min-w-0 flex-col gap-3 self-stretch rounded-lg border border-hairline bg-surface-strong p-3 md:flex",
              column.group.key === shown ? "flex" : "hidden",
            )}
          >
            <h2 className="flex items-center gap-2.5 px-2 pt-2 pb-1 text-title-sm font-semibold">
              <span className={cn("size-3 rounded-full", column.group.dot)} aria-hidden="true" />
              {column.group.label}
              <span className="ml-auto text-body-sm font-normal text-muted tabular-nums">
                {column.isPending || column.error ? "" : column.total}
              </span>
            </h2>
            {column.error ? (
              <Panel>
                <ErrorState error={column.error} onRetry={column.retry} className="min-h-0 py-6" />
              </Panel>
            ) : (
              <SmoothResizeWrapper>
                <CustomSuspense isLoading={column.isPending} fallback={<ColumnSkeleton />}>
                  <NoResultFoundWrapper
                    data={column.rows}
                    fallback={<p className="px-2 py-6 text-body-sm text-muted">Nothing here</p>}
                  >
                    <ul className="flex flex-col gap-3">
                      {column.rows.map((order) => (
                        <li key={order.id}>
                          <OrderCard order={order} base={base} />
                        </li>
                      ))}
                    </ul>
                  </NoResultFoundWrapper>
                </CustomSuspense>
              </SmoothResizeWrapper>
            )}
            <ShowIf condition={!column.isPending && column.total > column.rows.length}>
              <BaseButton asChild variant="secondary" size="sm">
                <Link href={`${base}/purchase-orders?view=list&tab=${column.group.key}`}>
                  See all {column.total}
                </Link>
              </BaseButton>
            </ShowIf>
          </section>
        ))}
      </div>
    </div>
  );
}

function OrderCard(props: { order: TPurchaseOrderRow; base: string }) {
  const { order, base } = props;
  const tone = toneOf(order.supplier.name);
  const day = orderDay(order);

  return (
    <Link
      href={`${base}/purchase-orders/${order.id}`}
      className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-4 tabular-nums transition-colors hover:border-ink"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-title-sm">{order.poNumber}</span>
        {day ? (
          <span
            className={cn(
              "text-caption-sm",
              day.isLate ? "font-semibold text-error-strong" : "text-muted",
            )}
          >
            {day.text}
          </span>
        ) : null}
      </span>
      <span className="flex min-w-0 items-center gap-3">
        <Avatar name={order.supplier.name} className={cn("size-8", tone.ground, tone.art)} />
        <span className="truncate text-body-sm">{order.supplier.name}</span>
      </span>
      <span className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-title-md">{formatMoney(order.totalAmount)}</span>
        {named.includes(order.status) ? (
          <StatusPill tone={purchaseOrderTones[order.status]}>
            {purchaseOrderStatusLabels[order.status]}
          </StatusPill>
        ) : (
          <span className="text-caption-sm text-muted">
            {formatCount(order.piecesOrdered)} pieces
          </span>
        )}
      </span>
    </Link>
  );
}

function ColumnSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading orders">
      <Skeleton className="h-32 rounded-md bg-canvas" />
      <Skeleton className="h-32 rounded-md bg-canvas" />
      <Skeleton className="h-32 rounded-md bg-canvas" />
    </div>
  );
}
