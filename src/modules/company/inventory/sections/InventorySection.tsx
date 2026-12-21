"use client";

import { Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { formatCount } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { useInventory } from "../services/inventory.service.hooks";
import { InventoryTable } from "./InventoryTable";

type TInventorySectionProps = {
  companySlug: string;
};

export function InventorySection(props: TInventorySectionProps) {
  const { companySlug } = props;
  const searchParams = useSearchParams();
  const warehousesQuery = useWarehouses();

  const query = searchParams.get("q") ?? "";
  const warehouseId = searchParams.get("warehouse") ?? "all";
  const attention = searchParams.get("attention") === "1";
  const inventoryQuery = useInventory({ query: useDeferredValue(query), warehouseId, attention });

  const rows = inventoryQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const total = inventoryQuery.data?.pages[0]?.meta?.total ?? 0;
  const warehouses = warehousesQuery.data ?? [];

  // Totals of the rows loaded so far: the backend sends no totals for the whole list.
  const onHand = rows.reduce((sum, row) => sum + row.onHand, 0);
  const reserved = rows.reduce((sum, row) => sum + row.reserved, 0);
  const available = rows.reduce((sum, row) => sum + row.available, 0);
  const quarantined = rows.reduce((sum, row) => sum + row.quarantined, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Inventory"
        description={`${total} product and warehouse lines across ${warehouses.length} warehouses`}
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <StatCard label="On hand" value={formatCount(onHand)} hint="In the building" />
        </li>
        <li>
          <StatCard label="Reserved" value={formatCount(reserved)} hint="Promised to customers" />
        </li>
        <li>
          <StatCard label="Available" value={formatCount(available)} hint="Can still be sold" />
        </li>
        <li>
          <StatCard
            label="Quarantine"
            value={formatCount(quarantined)}
            hint="Damaged or returned, not sellable"
          />
        </li>
      </ul>

      <div className="flex flex-col gap-3 xl:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search stock"
            placeholder="Search by name or SKU"
            defaultValue={query}
            className="pl-10"
            onChange={(event) => setUrlParam("q", event.target.value)}
          />
        </div>
        <div className="xl:w-56">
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
        <Button
          variant={attention ? "primary" : "secondary"}
          aria-pressed={attention}
          onClick={() => setUrlParam("attention", attention ? "" : "1")}
        >
          Needs attention
        </Button>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {inventoryQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
        {inventoryQuery.isError &&
          (isApiError(inventoryQuery.error) && inventoryQuery.error.kind === "forbidden" ? (
            <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
          ) : (
            <ErrorState
              message={inventoryQuery.error.message}
              onRetry={() => inventoryQuery.refetch()}
            />
          ))}
        {inventoryQuery.isSuccess &&
          (rows.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No stock matches your filters"
              description="Try a different search or clear the filters."
              action={
                <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <InventoryTable rows={rows} companySlug={companySlug} />
          ))}
        {inventoryQuery.isSuccess && (
          <InfiniteScrollFooter
            shown={rows.length}
            total={total}
            onLoadMore={() => {
              if (inventoryQuery.hasNextPage && !inventoryQuery.isFetchingNextPage) {
                void inventoryQuery.fetchNextPage();
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
