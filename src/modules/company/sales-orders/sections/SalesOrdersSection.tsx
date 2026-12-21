"use client";

import { Plus, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { toast } from "sonner";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { isApiError, toFieldErrors } from "@/lib/apiError";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useWorkspaceSession } from "@/modules/company/workspace-shell/WorkspaceSessionProvider";
import type { TSalesOrderFormValues } from "../sales-orders.types";
import { useCreateSalesOrder, useSalesOrders } from "../services/sales-orders.service.hooks";
import { SalesOrderFormDialog } from "./SalesOrderFormDialog";
import { SalesOrdersBoard } from "./SalesOrdersBoard";
import { SalesOrdersTable } from "./SalesOrdersTable";

type TSalesOrdersSectionProps = {
  companySlug: string;
};

export function SalesOrdersSection(props: TSalesOrdersSectionProps) {
  const { companySlug } = props;
  const searchParams = useSearchParams();
  const { role, membership } = useWorkspaceSession();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const create = useCreateSalesOrder();
  const warehousesQuery = useWarehouses();

  const view = searchParams.get("view") === "list" ? "list" : "board";
  const query = searchParams.get("q") ?? "";
  const warehouse = searchParams.get("warehouse") ?? "all";
  const due = searchParams.get("due") ?? "all";
  const rep = searchParams.get("rep") ?? "all";
  const ordersQuery = useSalesOrders({
    query: useDeferredValue(query),
    warehouseId: warehouse,
    due,
    rep,
    status: "all",
  });
  const orders = ordersQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = ordersQuery.data?.pages[0]?.meta?.total ?? 0;
  // The board shows the five working columns; the list also shows finished and stopped orders.
  const boardStatuses = ["PENDING", "CONFIRMED", "PICKING", "PACKED", "OUT_FOR_DELIVERY"];
  const visible =
    view === "board" ? orders.filter((order) => boardStatuses.includes(order.status)) : orders;
  const overdueCount = orders.filter((order) => order.isOverdue).length;
  // F10: a sales rep ships from the warehouse of the shop; only managers pick any warehouse.
  const lockedWarehouses = role === "staff" ? (membership?.warehouses ?? []) : null;

  const handleCreate = (values: TSalesOrderFormValues) => {
    create.mutate(values, {
      onSuccess: () => {
        toast.success("Order saved as Pending", {
          description: "Nothing is reserved until it is confirmed.",
        });
        setIsFormOpen(false);
        setServerErrors({});
      },
      onError: (error) => {
        const fields = toFieldErrors(error);
        if (Object.keys(fields).length > 0) setServerErrors(fields);
        else toast.error(error.message);
      },
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search sales orders"
            placeholder="Search by order number or shop"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div role="group" aria-label="View" className="flex rounded-md border border-hairline p-1">
          {viewOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={view === option.value}
              onClick={() => setUrlParam("view", option.value, "board")}
              className={cn(
                "rounded-sm px-4 py-2 text-body-sm",
                view === option.value ? "bg-ink text-canvas" : "text-ink hover:bg-surface-soft",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus aria-hidden="true" />
          New order
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:w-56">
          <Select
            aria-label="Filter by warehouse"
            value={warehouse}
            onChange={(event) => setUrlParam("warehouse", event.target.value, "all")}
          >
            <option value="all">All warehouses</option>
            {(warehousesQuery.data ?? []).map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:w-44">
          <Select
            aria-label="Filter by due date"
            value={due}
            onChange={(event) => setUrlParam("due", event.target.value, "all")}
          >
            <option value="all">Any due date</option>
            <option value="today">Due today</option>
            <option value="overdue">Overdue</option>
          </Select>
        </div>
        <div className="sm:w-44">
          <Select
            aria-label="Filter by sales rep"
            value={rep}
            onChange={(event) => setUrlParam("rep", event.target.value, "all")}
          >
            <option value="all">All SRs</option>
            {salesRepOptions(orders).map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
            <option value="phone">Phone orders</option>
          </Select>
        </div>
        {overdueCount > 0 && (
          <span className="text-body-sm text-error-strong">{overdueCount} overdue</span>
        )}
      </div>

      {ordersQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
      {ordersQuery.isError &&
        (isApiError(ordersQuery.error) && ordersQuery.error.kind === "forbidden" ? (
          <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
        ) : (
          <ErrorState message={ordersQuery.error.message} onRetry={() => ordersQuery.refetch()} />
        ))}
      {ordersQuery.isSuccess &&
        (visible.length === 0 ? (
          <div className="rounded-md border border-hairline bg-canvas">
            <EmptyState
              icon={SearchX}
              title="No sales orders match your filters"
              description="Try a different search or clear the filters."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          </div>
        ) : view === "board" ? (
          <SalesOrdersBoard orders={visible} companySlug={companySlug} />
        ) : (
          <div className="rounded-md border border-hairline bg-canvas">
            <SalesOrdersTable orders={visible} companySlug={companySlug} />
          </div>
        ))}
      {ordersQuery.isSuccess && (
        <InfiniteScrollFooter
          shown={orders.length}
          total={total}
          onLoadMore={() => {
            if (ordersQuery.hasNextPage && !ordersQuery.isFetchingNextPage) {
              void ordersQuery.fetchNextPage();
            }
          }}
        />
      )}

      <SalesOrderFormDialog
        open={isFormOpen}
        saving={create.isPending}
        serverErrors={serverErrors}
        lockedWarehouses={lockedWarehouses}
        canPriceOverride={role !== "staff"}
        onSave={handleCreate}
        onClose={() => {
          setIsFormOpen(false);
          setServerErrors({});
        }}
      />
    </div>
  );
}

// The rep filter lists every rep seen in the loaded orders.
function salesRepOptions(orders: { salesRep: { id: string; name: string } | null }[]) {
  const reps = new Map<string, string>();
  for (const order of orders) {
    if (order.salesRep) reps.set(order.salesRep.id, order.salesRep.name);
  }
  return [...reps].map(([id, name]) => ({ id, name }));
}

const viewOptions = [
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
];
