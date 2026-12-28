"use client";

import { Download, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue } from "react";
import { AccessDenied } from "@/components/AccessDenied";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { PageHeader } from "@/components/PageHeader";
import { Panel } from "@/components/Panel";
import { TruckMark } from "@/components/art/TruckMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { isApiError } from "@/lib/apiError";
import { formatSheetTime } from "@/lib/formatDate";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { useWarehouses } from "@/modules/company/warehouses/services/warehouses.service.hooks";
import { movementLabels, toCsv } from "../../inventory-calc";
import { useStockMovements } from "../../services/inventory.service.hooks";
import { movementTypes } from "../../inventory.types";
import { StockMovementsTable } from "./StockMovementsTable";

type TStockMovementsSectionProps = {
  companySlug: string;
};

export function StockMovementsSection(props: TStockMovementsSectionProps) {
  const { companySlug } = props;
  const searchParams = useSearchParams();
  const warehousesQuery = useWarehouses();

  const query = searchParams.get("q") ?? "";
  const warehouseId = searchParams.get("warehouse") ?? "all";
  const type = searchParams.get("type") ?? "all";
  const movementsQuery = useStockMovements({
    query: useDeferredValue(query),
    warehouseId,
    type,
    productId: searchParams.get("productId") ?? undefined,
  });

  const visible = movementsQuery.data?.pages.flatMap((page) => page.data) ?? [];
  const warehouses = warehousesQuery.data ?? [];
  const exportCsv = () => {
    const header = [
      "Time",
      "Type",
      "Product",
      "Batch",
      "Warehouse",
      "Shelf",
      "Change",
      "Reference",
      "By",
    ];
    const body = visible.map((m) => [
      formatSheetTime(m.createdAt),
      movementLabels[m.movementType],
      m.product.name,
      m.batch?.batchNumber ?? "",
      m.warehouse.name,
      m.shelf.code,
      String(m.quantityDelta),
      m.referenceNumber ?? "",
      m.createdBy?.name ?? "",
    ]);
    const url = URL.createObjectURL(
      new Blob([toCsv([header, ...body])], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "stock-movements.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Stock movements"
        description="Every change, never edited or deleted"
        actions={
          <Button variant="secondary" onClick={exportCsv} disabled={visible.length === 0}>
            <Download aria-hidden="true" />
            Download CSV
          </Button>
        }
      />

      <Panel className="overflow-hidden">
        <div className="bg-primary text-on-primary">
          <div className="flex items-end justify-between gap-4 px-6 pt-6 pb-3">
            <div>
              <p className="text-display-lg">Every move, from and to</p>
              <p className="text-body-sm">A permanent record of the pieces that moved.</p>
            </div>
            <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-32" />
          </div>
          <div className="road h-4" />
        </div>
      </Panel>
      <Panel className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 xl:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Search movements"
              placeholder="Product, shelf or reference"
              defaultValue={searchParams.get("q") ?? ""}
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
          <div className="xl:w-48">
            <Select
              aria-label="Filter by type"
              value={type}
              onChange={(event) => setUrlParam("type", event.target.value, "all")}
            >
              <option value="all">All types</option>
              {movementTypes.map((key) => (
                <option key={key} value={key}>
                  {movementLabels[key]}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="border-t border-hairline-soft">
          {movementsQuery.isPending && <Skeleton className="h-96 w-full" aria-busy="true" />}
          {movementsQuery.isError &&
            (isApiError(movementsQuery.error) && movementsQuery.error.kind === "forbidden" ? (
              <AccessDenied backHref={`/workspace/${companySlug}/dashboard`} />
            ) : (
              <ErrorState
                message={movementsQuery.error.message}
                onRetry={() => movementsQuery.refetch()}
              />
            ))}
          {movementsQuery.isSuccess &&
            (visible.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No movements match your filters"
                description="Try a different search or clear the filters."
                action={
                  <Button variant="secondary" size="sm" onClick={clearUrlParams}>
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <StockMovementsTable movements={visible} companySlug={companySlug} />
            ))}
          {movementsQuery.isSuccess && movementsQuery.hasNextPage && (
            <div className="flex justify-center border-t border-hairline p-4">
              <Button
                variant="secondary"
                onClick={() => movementsQuery.fetchNextPage()}
                disabled={movementsQuery.isFetchingNextPage}
              >
                {movementsQuery.isFetchingNextPage ? "Loading…" : "Load more"}
              </Button>
            </div>
          )}
          {movementsQuery.isSuccess && !movementsQuery.hasNextPage && visible.length > 0 && (
            <p className="border-t border-hairline p-4 text-center text-body-sm text-muted">
              That is every movement.
            </p>
          )}
        </div>
      </Panel>
    </div>
  );
}
