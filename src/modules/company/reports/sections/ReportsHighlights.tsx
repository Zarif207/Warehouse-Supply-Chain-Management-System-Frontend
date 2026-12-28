"use client";

import { Panel } from "@/components/Panel";
import { ErrorState } from "@/components/ErrorState";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/configs/env_config";
import { useWarehouseScope } from "@/modules/company/workspace-shell/warehouse-scope";
import { formatDate } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { useCompanyDashboard } from "@/modules/company/dashboard/services/dashboard.service.hooks";
import type { TManagementDashboard } from "@/modules/company/dashboard/dashboard.types";

export function ReportsHighlights() {
  const { figures } = useCompanyDashboard();
  const { warehouseId } = useWarehouseScope();
  if (env.apiMocks && warehouseId)
    return (
      <Panel className="p-6">
        <p className="text-body-sm text-muted">
          The sample sales and stock-flow totals are not available by individual warehouse. Choose
          all warehouses to see them.
        </p>
      </Panel>
    );
  if (figures.error) {
    return (
      <ErrorState
        title="Could not load sales and stock flow"
        message={figures.error.message}
        onRetry={() => figures.refetch()}
      />
    );
  }
  const data = figures.data;
  return (
    <CustomSuspense
      isLoading={!data || figures.isPlaceholderData}
      fallback={
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-72 w-full" />
          <Skeleton className="h-72 w-full" />
        </div>
      }
    >
      {data ? <SalesAndStock data={data} /> : null}
    </CustomSuspense>
  );
}

function SalesAndStock(props: { data: TManagementDashboard }) {
  const { data } = props;
  const flow = data.stockFlow;
  const max = Math.max(1, ...flow.flatMap((row) => [row.piecesReceived, row.piecesShipped]));
  return (
    <div className="grid items-start gap-4 lg:grid-cols-3">
      <Panel className="flex flex-col justify-between gap-5 overflow-hidden bg-primary p-6 text-on-primary">
        <div>
          <p className="text-title-sm">Sales in 30 days</p>
          <p className="mt-2 break-words text-display-lg tabular-nums">
            {formatMoney(data.salesLast30Days)}
          </p>
          <p className="mt-1 text-caption-sm">As of {formatDate(data.dataAsOf.slice(0, 10))}</p>
        </div>
        <p className="text-body-sm">
          The current sales total. Daily amounts are not available yet.
        </p>
      </Panel>
      <Panel className="flex min-w-0 flex-col gap-5 p-6 lg:col-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-board">Pieces in and out</h2>
            <p className="text-caption-sm text-muted">{flow.length} days shown</p>
          </div>
          <div className="flex flex-wrap gap-3 text-caption-sm text-muted">
            <span className="flex items-center gap-1.5">
              <i className="size-3 rounded-xs bg-primary" />
              Received
            </span>
            <span className="flex items-center gap-1.5">
              <i className="size-3 rounded-xs bg-pack-sky" />
              Shipped
            </span>
          </div>
        </div>
        <NoResultFoundWrapper data={flow} title="No stock movements in this period">
          <div className="flex flex-col gap-3" aria-label="Daily stock flow">
            {flow.map((row) => (
              <div key={row.date} className="flex items-center gap-3">
                <p className="w-24 shrink-0 text-caption-sm text-muted">
                  {formatDate(row.date.slice(0, 10))}
                </p>
                <div className="min-w-0 flex-1">
                  <FlowBar value={row.piecesReceived} max={max} type="Received" />
                  <FlowBar value={row.piecesShipped} max={max} type="Shipped" />
                </div>
              </div>
            ))}
          </div>
        </NoResultFoundWrapper>
      </Panel>
    </div>
  );
}

function FlowBar(props: { value: number; max: number; type: "Received" | "Shipped" }) {
  const { value, max, type } = props;
  return (
    <div className="flex items-center gap-2">
      <div className="h-2.5 flex-1 rounded-full bg-surface-soft" aria-hidden="true">
        <div
          className={
            type === "Received"
              ? "h-full rounded-full bg-primary"
              : "h-full rounded-full bg-pack-sky"
          }
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
      <p
        className="min-w-14 text-right text-caption-sm tabular-nums text-muted"
        aria-label={`${type} ${formatCount(value)}`}
      >
        {formatCount(value)}
      </p>
    </div>
  );
}
