"use client";

import { SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  getOrderLimit,
  getPlannerStatus,
  plannerRowKey,
  plannerStatusLabels,
  SAFETY_DAYS,
  type TPlannerStatus,
} from "../reorder-planner";
import { useAllReorderSuggestions } from "../services/reorder-planner.service.hooks";
import { PlannerDetail } from "./PlannerDetail";

type TReorderPlannerSectionProps = {
  companySlug: string;
};

const statusOrder: TPlannerStatus[] = ["ORDER_NOW", "ENOUGH", "NO_DATA"];

export function ReorderPlannerSection(props: TReorderPlannerSectionProps) {
  const { companySlug } = props;
  const base = `/workspace/${companySlug}`;
  const { role } = useWorkspaceSession();
  const searchParams = useSearchParams();
  const warehousesQuery = useWarehouses();
  const suggestionsQuery = useAllReorderSuggestions();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const warehouseId = searchParams.get("warehouse") ?? "all";
  const status = searchParams.get("status") ?? "all";

  // Reorder planning is for the owner and the manager (PRD feature 10).
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;

  const all = suggestionsQuery.data ?? [];
  const inWarehouse = all.filter(
    (item) => warehouseId === "all" || item.warehouse.id === warehouseId,
  );
  const rows = inWarehouse
    .filter((item) => status === "all" || getPlannerStatus(item) === status)
    .sort(
      (a, b) =>
        statusOrder.indexOf(getPlannerStatus(a)) - statusOrder.indexOf(getPlannerStatus(b)) ||
        (a.daysLeft ?? Infinity) - (b.daysLeft ?? Infinity),
    );
  const selected = rows.find((item) => plannerRowKey(item) === selectedKey) ?? null;

  const count = (wanted: TPlannerStatus) =>
    inWarehouse.filter((item) => getPlannerStatus(item) === wanted).length;
  const ordered = inWarehouse.filter((item) => item.onOrder > 0);
  const orderedPieces = ordered.reduce((sum, item) => sum + item.onOrder, 0);
  const warehouses = warehousesQuery.data ?? [];
  const isLoading = suggestionsQuery.isPending;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reorder planner"
        description="Worked out from the last 30 days of sales in each warehouse. It suggests; it never orders by itself."
        actions={
          <div className="w-48">
            <Select
              aria-label="Filter by warehouse"
              value={warehouseId}
              onChange={(event) => setUrlParam("warehouse", event.target.value, "all")}
            >
              <option value="all">All warehouses</option>
              {warehouses.map((warehouse) => (
                <option key={warehouse.id} value={warehouse.id}>
                  {warehouse.name}
                </option>
              ))}
            </Select>
          </div>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <StatCard
            label="Order now"
            value={formatCount(count("ORDER_NOW"))}
            hint="Stock runs out before a delivery"
            isProblem={count("ORDER_NOW") > 0}
          />
        </li>
        <li>
          <StatCard
            label="Enough stock"
            value={formatCount(count("ENOUGH"))}
            hint="No order needed"
          />
        </li>
        <li>
          <StatCard
            label="Not enough data"
            value={formatCount(count("NO_DATA"))}
            hint="Less than 7 days of sales"
          />
        </li>
        <li>
          <StatCard
            label="Already ordered"
            value={`${formatCount(ordered.length)} ${ordered.length === 1 ? "line" : "lines"}`}
            hint={`${formatCount(orderedPieces)} pieces on order`}
          />
        </li>
      </ul>

      <div className="flex flex-col gap-3 sm:w-56">
        <Select
          aria-label="Filter by status"
          value={status}
          onChange={(event) => setUrlParam("status", event.target.value, "all")}
        >
          <option value="all">All statuses</option>
          {statusOrder.map((item) => (
            <option key={item} value={item}>
              {plannerStatusLabels[item]}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="min-w-0 rounded-md border border-hairline bg-canvas">
          {isLoading && <Skeleton className="h-96 w-full" aria-busy="true" />}
          {suggestionsQuery.isError &&
            (isApiError(suggestionsQuery.error) && suggestionsQuery.error.kind === "forbidden" ? (
              <AccessDenied backHref={`${base}/dashboard`} />
            ) : (
              <ErrorState
                message={suggestionsQuery.error.message}
                onRetry={() => suggestionsQuery.refetch()}
              />
            ))}
          {!isLoading &&
            suggestionsQuery.isSuccess &&
            (rows.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="Nothing matches your filters"
                description="Try another warehouse or status."
                action={
                  <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product · warehouse</TableHead>
                    <TableHead className="text-right">Available</TableHead>
                    <TableHead className="text-right">Sells a day</TableHead>
                    <TableHead className="text-right">Days left</TableHead>
                    <TableHead className="text-right">Order when</TableHead>
                    <TableHead className="text-right">Suggest</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((item) => {
                    const rowStatus = getPlannerStatus(item);
                    const key = plannerRowKey(item);
                    return (
                      <TableRow key={key} data-state={key === selectedKey ? "selected" : undefined}>
                        <TableCell>
                          <button
                            type="button"
                            className="flex flex-col text-left hover:underline"
                            aria-pressed={key === selectedKey}
                            onClick={() => setSelectedKey(key)}
                          >
                            <span className="text-title-sm">{item.product.name}</span>
                            <span className="text-body-sm text-muted">{item.warehouse.name}</span>
                          </button>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatCount(item.available)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {item.averageDailySales}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {item.daysLeft ?? "-"}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          ≤ {getOrderLimit(item)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {rowStatus === "ORDER_NOW" ? formatCount(item.suggestedQuantity) : "-"}
                        </TableCell>
                        <TableCell>
                          <Badge variant={rowStatus === "ORDER_NOW" ? "error" : "neutral"}>
                            {plannerStatusLabels[rowStatus]}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            ))}
          <p className="border-t border-hairline p-4 text-body-sm text-muted">
            Quantities are in pieces. Order when days left ≤ the supplier&apos;s delivery days +{" "}
            {SAFETY_DAYS} safety days.
          </p>
        </div>

        {selected ? (
          <PlannerDetail key={plannerRowKey(selected)} item={selected} />
        ) : (
          <p className="h-fit rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
            Choose a product to see how the number was worked out.
          </p>
        )}
      </div>
    </div>
  );
}
