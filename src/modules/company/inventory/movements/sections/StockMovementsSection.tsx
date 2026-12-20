"use client";

import { Download, Search, SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { InfiniteScrollFooter } from "@/components/InfiniteScrollFooter";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useVisibleCount } from "@/hooks/useVisibleCount";
import { formatCount } from "@/lib/formatNumber";
import { clearUrlParams, setUrlParam } from "@/lib/urlFilters";
import { getMovementTotals, movementLabels, toCsv } from "../../inventory-calc";
import type { TMovement, TMovementType } from "../../inventory.types";
import { StockMovementsTable } from "./StockMovementsTable";

type TStockMovementsSectionProps = {
  companySlug: string;
  movements: TMovement[];
  productNames: Record<string, string>;
  warehouses: string[];
};

export function StockMovementsSection(props: TStockMovementsSectionProps) {
  const { companySlug, movements, productNames, warehouses } = props;
  const searchParams = useSearchParams();

  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const warehouse = searchParams.get("warehouse") ?? "all";
  const type = searchParams.get("type") ?? "all";

  const visible = movements.filter((movement) => {
    if (warehouse !== "all" && movement.warehouseName !== warehouse) return false;
    if (type !== "all" && movement.type !== type) return false;
    const text = `${productNames[movement.productId]} ${movement.batch} ${movement.place} ${movement.reference}`;
    return !query || text.toLowerCase().includes(query);
  });
  const { count, showMore } = useVisibleCount(searchParams.toString());
  const totals = getMovementTotals(visible);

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
      m.at.replace("T", " "),
      movementLabels[m.type],
      productNames[m.productId],
      m.batch,
      m.warehouseName,
      m.place,
      String(m.change),
      m.reference,
      m.by,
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
        description="Every change to stock, in order. Rows are permanent: mistakes are fixed with a new entry, never an edit or a delete."
        actions={
          <Button variant="secondary" onClick={exportCsv} disabled={visible.length === 0}>
            <Download aria-hidden="true" />
            Export CSV
          </Button>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <StatCard
            label="Pieces in"
            value={`+${formatCount(totals.unitsIn)}`}
            hint="Received, moved in, returned"
          />
        </li>
        <li>
          <StatCard
            label="Pieces out"
            value={`−${formatCount(Math.abs(totals.unitsOut))}`}
            hint="Delivered or moved out"
          />
        </li>
        <li>
          <StatCard
            label="Count corrections"
            value={`${totals.corrections < 0 ? "−" : "+"}${formatCount(Math.abs(totals.corrections))}`}
            hint="Found while counting shelves"
          />
        </li>
        <li>
          <StatCard
            label="Entries"
            value={formatCount(totals.entries)}
            hint="Matching your filters"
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
            value={warehouse}
            onChange={(event) => setUrlParam("warehouse", event.target.value, "all")}
          >
            <option value="all">All warehouses</option>
            {warehouses.map((name) => (
              <option key={name} value={name}>
                {name}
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
            {(Object.keys(movementLabels) as TMovementType[]).map((key) => (
              <option key={key} value={key}>
                {movementLabels[key]}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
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
          <StockMovementsTable
            movements={visible.slice(0, count)}
            productNames={productNames}
            companySlug={companySlug}
          />
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>
      <p className="text-body-sm text-muted">Read-only record. Sample data.</p>
    </div>
  );
}
