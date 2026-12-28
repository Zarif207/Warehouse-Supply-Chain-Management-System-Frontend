"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { cn } from "@/lib/cn";
import { setUrlParam } from "@/lib/urlFilters";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import {
  getPlannerStatus,
  plannerRowKey,
  plannerStatusLabels,
  roundToCartons,
  SAFETY_DAYS,
  type TPlannerStatus,
} from "../reorder-planner";
import { useAllReorderSuggestions } from "../services/reorder-planner.service.hooks";
import { groupDrafts, ReorderDraftModal, type TReorderLine } from "./ReorderDraftModal";

const statusOrder: TPlannerStatus[] = ["ORDER_NOW", "ENOUGH", "NO_DATA"];
export function ReorderPlannerSection({ companySlug }: { companySlug: string }) {
  const params = useSearchParams();
  const { role } = useWorkspaceSession();
  const base = `/workspace/${companySlug}`;
  const warehouses = useWarehouses();
  const query = useAllReorderSuggestions();
  const [chosen, setChosen] = useState<Record<string, boolean>>({});
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [review, setReview] = useState<TReorderLine[]>();
  const warehouseId = params.get("warehouse") ?? "all";
  const status = params.get("status") ?? "all";
  const { count, showMore } = useVisibleCount(`${warehouseId}:${status}`, 12);
  if (role === "staff") return <AccessDenied backHref={`${base}/dashboard`} />;
  const rows = (query.data ?? [])
    .filter(
      (item) =>
        (warehouseId === "all" || item.warehouse.id === warehouseId) &&
        (status === "all" || getPlannerStatus(item) === status),
    )
    .sort(
      (a, b) =>
        statusOrder.indexOf(getPlannerStatus(a)) - statusOrder.indexOf(getPlannerStatus(b)) ||
        (a.daysLeft ?? Infinity) - (b.daysLeft ?? Infinity),
    );
  const quantity = (key: string, suggestion: number, cartonSize: number) =>
    quantities[key] ?? roundToCartons(suggestion, cartonSize);
  const picked = rows
    .filter(
      (item) =>
        getPlannerStatus(item) === "ORDER_NOW" &&
        item.supplier &&
        chosen[plannerRowKey(item)] !== false,
    )
    .map((item) => ({
      item,
      quantity: quantity(plannerRowKey(item), item.suggestedQuantity, item.cartonSize),
    }))
    .filter((line) => line.quantity > 0);
  const groups = groupDrafts(picked);
  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Reorder planner"
        description="From the last 30 days of sales. It never orders by itself."
        actions={
          <>
            <Select
              aria-label="Warehouse"
              value={warehouseId}
              onChange={(e) => setUrlParam("warehouse", e.target.value, "all")}
            >
              <option value="all">All warehouses</option>
              {warehouses.data?.map((w) => (
                <option value={w.id} key={w.id}>
                  {w.name}
                </option>
              ))}
            </Select>
            <Select
              aria-label="Status"
              value={status}
              onChange={(e) => setUrlParam("status", e.target.value, "all")}
            >
              <option value="all">All statuses</option>
              {statusOrder.map((s) => (
                <option key={s} value={s}>
                  {plannerStatusLabels[s]}
                </option>
              ))}
            </Select>
            <BaseButton disabled={!groups.length} onClick={() => setReview(picked)}>
              Make {groups.length || ""} purchase {groups.length === 1 ? "order" : "orders"}
            </BaseButton>
          </>
        }
      />
      <Panel className="flex flex-col gap-2 p-4">
        {query.isPending ? (
          <Skeleton className="h-96 w-full" />
        ) : query.isError ? (
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        ) : rows.length ? (
          <>
            <div className="hidden grid-cols-8 gap-3 px-4 text-caption-sm text-muted lg:grid">
              <span className="col-span-3">Product, sold a day</span>
              <div className="col-span-3 flex justify-between">
                <span>Today</span>
                <span>10</span>
                <span>20</span>
                <span>30</span>
                <span>40 days</span>
              </div>
              <span className="col-span-2 text-right">To order</span>
            </div>
            {rows.slice(0, count).map((item) => {
              const key = plannerRowKey(item);
              const needed = getPlannerStatus(item) === "ORDER_NOW";
              const canChoose = needed && !!item.supplier;
              const selected = canChoose && chosen[key] !== false;
              const qty = quantity(key, item.suggestedQuantity, item.cartonSize);
              const carton = Math.max(1, item.cartonSize);
              return (
                <div
                  key={key}
                  className={cn(
                    "grid items-center gap-3 rounded-md px-3 py-3 lg:grid-cols-8",
                    selected && "bg-primary-soft",
                  )}
                >
                  <div className="flex items-center gap-3 lg:col-span-3">
                    {canChoose ? (
                      <input
                        type="checkbox"
                        aria-label={`Order ${item.product.name} for ${item.warehouse.name}`}
                        checked={selected}
                        onChange={(e) =>
                          setChosen((prev) => ({ ...prev, [key]: e.target.checked }))
                        }
                        className="size-5 accent-primary"
                      />
                    ) : (
                      <span className="size-5" />
                    )}
                    <ProductTile name={item.product.name} className="size-10" />
                    <div>
                      <p className="text-body-sm font-semibold">{item.product.name}</p>
                      <p className="text-caption-sm text-muted">
                        {item.averageDailySales} a day, {item.warehouse.name}
                      </p>
                    </div>
                  </div>
                  <div className="relative flex min-w-0 items-center gap-2 lg:col-span-3">
                    <div className="relative h-2 flex-1 rounded-full bg-surface-strong">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          needed ? "bg-primary" : "bg-muted-soft",
                        )}
                        style={{
                          width: `${Math.min(100, Math.max(0, ((item.daysLeft ?? 0) / 40) * 100))}%`,
                        }}
                      />
                      {item.supplier ? (
                        <span
                          className="absolute bottom-0 -translate-x-1/2"
                          style={{ left: `${Math.min(100, (item.leadTimeDays / 40) * 100)}%` }}
                        >
                          <TruckMark
                            first="fill-primary"
                            second="fill-ink"
                            wheel="stroke-ink"
                            className="w-7"
                          />
                        </span>
                      ) : null}
                    </div>
                    <span className="text-caption-sm font-semibold">
                      {item.daysLeft === null ? "No data" : `${item.daysLeft} days`}
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-2 lg:col-span-2">
                    {canChoose ? (
                      <>
                        <BaseButton
                          variant="secondary"
                          size="sm"
                          aria-label="One fewer carton"
                          disabled={qty <= carton}
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [key]: Math.max(carton, qty - carton),
                            }))
                          }
                        >
                          −
                        </BaseButton>
                        <span className="whitespace-nowrap text-body-sm">
                          {qty / carton} cartons
                        </span>
                        <BaseButton
                          variant="secondary"
                          size="sm"
                          aria-label="One more carton"
                          onClick={() =>
                            setQuantities((prev) => ({ ...prev, [key]: qty + carton }))
                          }
                        >
                          +
                        </BaseButton>
                        <span className="font-semibold">{qty}</span>
                      </>
                    ) : (
                      <span className="text-body-sm text-muted">
                        {needed ? "No supplier" : plannerStatusLabels[getPlannerStatus(item)]}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
            <InfiniteScrollFooter
              shown={Math.min(count, rows.length)}
              total={rows.length}
              onLoadMore={showMore}
            />
            <p className="border-t border-hairline-soft pt-4 text-caption-sm text-muted">
              Bar: days stock lasts. Truck: expected delivery. Order when days left are delivery
              days plus {SAFETY_DAYS} or fewer.
            </p>
          </>
        ) : (
          <EmptyState title="Nothing matches your filters" />
        )}
      </Panel>
      {review ? (
        <ReorderDraftModal lines={review} base={base} onClose={() => setReview(undefined)} />
      ) : null}
    </div>
  );
}
