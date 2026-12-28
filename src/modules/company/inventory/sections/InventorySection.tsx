"use client";
import { Package, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer } from "@/components/reusable-components/overlays/drawer/Drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { isApiError } from "@/lib/apiError";
import { cn } from "@/lib/cn";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import type { TInventoryRow } from "../inventory.types";
import { useInventory } from "../services/inventory.service.hooks";
import { InventoryTable, inventoryRowKey } from "./InventoryTable";
import { StockOverview } from "./StockOverview";

const isLow = (row: TInventoryRow) => row.isLow || row.available <= 0;

export function InventorySection({ companySlug }: { companySlug: string }) {
  const params = useSearchParams();
  const warehouses = useWarehouses();
  const query = params.get("q") ?? "";
  const warehouseId = params.get("warehouse") ?? "all";
  const attention = params.get("attention") === "1";
  const filter = params.get("show") ?? "all";
  const isFiltered = query !== "" || warehouseId !== "all" || filter !== "all" || attention;
  const search = useDeferredValue(query);
  const everything = useInventory({ query: search, warehouseId, attention: false });
  // Low, expiring and empty lines, also what the chips count.
  const flagged = useInventory({ query: search, warehouseId, attention: true });
  const inventory = attention || filter !== "all" ? flagged : everything;
  const allRows = inventory.data?.pages.flatMap((p) => p.data) ?? [];
  const rows = allRows.filter((row) =>
    filter === "low" ? isLow(row) : filter === "expiry" ? row.isExpiringSoon : true,
  );
  // A count is shown only when every flagged line is loaded.
  const flaggedRows =
    flagged.data && !flagged.hasNextPage ? flagged.data.pages.flatMap((p) => p.data) : undefined;
  const total = inventory.data?.pages[0]?.meta?.total ?? 0;
  const [selected, setSelected] = useState<string>();
  const [drawer, setDrawer] = useState<TInventoryRow>();
  const wide = useMediaQuery("(min-width: 1024px)");
  const chosen = rows.find((row) => inventoryRowKey(row) === selected) ?? rows[0];
  const base = `/workspace/${companySlug}`;
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Inventory"
        description={inventory.isSuccess ? `${total} stock lines` : undefined}
        actions={
          <Select
            aria-label="Warehouse"
            value={warehouseId}
            onChange={(e) => setUrlParam("warehouse", e.target.value, "all")}
          >
            <option value="all">All warehouses</option>
            {warehouses.data?.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </Select>
        }
      />
      <div className="grid items-stretch gap-4 lg:grid-cols-3">
        <Panel className="flex min-w-0 flex-col gap-3 p-3">
          <Input
            type="search"
            aria-label="Search stock"
            placeholder="Search by name or SKU"
            defaultValue={query}
            onChange={(e) => setUrlParam("q", e.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            {[
              { value: "all", label: "All", count: everything.data?.pages[0]?.meta?.total },
              { value: "low", label: "Low", count: flaggedRows?.filter(isLow).length },
              {
                value: "expiry",
                label: "Expires soon",
                count: flaggedRows?.filter((row) => row.isExpiringSoon).length,
              },
            ].map((item) => (
              <button
                type="button"
                key={item.value}
                aria-pressed={filter === item.value}
                className={cn(
                  "rounded-full px-3 py-2 text-caption-sm font-semibold",
                  filter === item.value ? "bg-primary-soft text-primary-text" : "bg-surface-soft",
                )}
                onClick={() => setUrlParam("show", item.value, "all")}
              >
                {item.label}
                <ShowIf condition={item.count !== undefined}>
                  <span className="ml-1 font-normal">{item.count}</span>
                </ShowIf>
              </button>
            ))}
          </div>
          {inventory.isPending ? (
            <Skeleton className="h-96 w-full" />
          ) : inventory.isError ? (
            isApiError(inventory.error) && inventory.error.kind === "forbidden" ? (
              <AccessDenied backHref={`${base}/dashboard`} />
            ) : (
              <ErrorState error={inventory.error} onRetry={() => inventory.refetch()} />
            )
          ) : rows.length ? (
            <InventoryTable
              rows={rows}
              selectedKey={wide && chosen ? inventoryRowKey(chosen) : undefined}
              multipleWarehouses={warehouseId === "all"}
              onChoose={(row) => {
                setSelected(inventoryRowKey(row));
                if (!wide) setDrawer(row);
              }}
            />
          ) : !isFiltered ? (
            // A product shows here with 0 pieces, so an empty list means there are no products.
            <EmptyState
              icon={Package}
              title="No products yet"
              description="Add your first product to see its stock here."
            />
          ) : (
            <EmptyState
              icon={SearchX}
              title="No stock matches your filters"
              action={
                <Button variant="secondary" onClick={clearUrlParams}>
                  Clear filters
                </Button>
              }
            />
          )}
          {inventory.isSuccess ? (
            <InfiniteScrollFooter
              shown={allRows.length}
              total={total}
              onLoadMore={() => {
                if (inventory.hasNextPage && !inventory.isFetchingNextPage)
                  void inventory.fetchNextPage();
              }}
            />
          ) : null}
        </Panel>
        <Panel className="hidden overflow-hidden lg:col-span-2 lg:block">
          {chosen ? (
            <StockOverview key={inventoryRowKey(chosen)} row={chosen} base={base} />
          ) : (
            <EmptyState title="Choose a product" />
          )}
        </Panel>
      </div>
      <Drawer
        open={Boolean(drawer) && !wide}
        onOpenChange={(open) => !open && setDrawer(undefined)}
        initialPageId="stock"
      >
        <Drawer.Page
          id="stock"
          title={drawer?.product.name ?? "Stock"}
          description={drawer?.product.sku}
        >
          {drawer ? (
            <StockOverview key={inventoryRowKey(drawer)} compact row={drawer} base={base} />
          ) : null}
        </Drawer.Page>
      </Drawer>
    </div>
  );
}
