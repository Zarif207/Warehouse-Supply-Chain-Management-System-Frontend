"use client";

import { Search, SearchX } from "lucide-react";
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
import type { TProduct } from "@/modules/company/products/products.types";
import { getProductStock } from "../inventory-calc";
import type { TQuarantineRow, TStockRow } from "../inventory.types";
import { InventoryTable } from "./InventoryTable";

type TInventorySectionProps = {
  companySlug: string;
  products: TProduct[];
  stockRows: TStockRow[];
  quarantineRows: TQuarantineRow[];
  warehouses: string[];
  today: string;
};

export function InventorySection(props: TInventorySectionProps) {
  const { companySlug, products, stockRows, quarantineRows, warehouses, today } = props;
  const searchParams = useSearchParams();

  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const warehouse = warehouses.includes(searchParams.get("warehouse") ?? "")
    ? (searchParams.get("warehouse") as string)
    : "all";
  const attention = searchParams.get("attention") === "1";

  const stocks = products.map((product) =>
    getProductStock(product, stockRows, quarantineRows, warehouse, today),
  );
  const visible = stocks.filter((stock) => {
    const { name, code } = stock.product;
    if (query && !`${name} ${code}`.toLowerCase().includes(query)) return false;
    // A product with no pieces in the chosen warehouse is not part of that warehouse's view.
    if (warehouse !== "all" && stock.rows.length === 0 && stock.quarantine === 0) return false;
    if (attention && !stock.needsAttention) return false;
    return true;
  });
  const { count, showMore } = useVisibleCount(searchParams.toString());

  const onHand = stocks.reduce((sum, stock) => sum + stock.onHand, 0);
  const reserved = stocks.reduce((sum, stock) => sum + stock.reserved, 0);
  const quarantine = stocks.reduce((sum, stock) => sum + stock.quarantine, 0);
  const attentionCount = stocks.filter((stock) => stock.needsAttention).length;
  const shelfCount = new Set(
    stockRows
      .filter((row) => warehouse === "all" || row.warehouseName === warehouse)
      .map((row) => `${row.warehouseName}/${row.shelf}`),
  ).size;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Inventory"
        description={`${products.length} products across ${warehouses.length} warehouses and ${shelfCount} shelves`}
      />

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <li>
          <StatCard label="On hand" value={formatCount(onHand)} hint="In the building" />
        </li>
        <li>
          <StatCard label="Reserved" value={formatCount(reserved)} hint="Promised to customers" />
        </li>
        <li>
          <StatCard
            label="Available"
            value={formatCount(onHand - reserved)}
            hint="Can still be sold"
          />
        </li>
        <li>
          <StatCard
            label="Quarantine"
            value={formatCount(quarantine)}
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
            placeholder="Search by name or code"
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
        <Button
          variant={attention ? "primary" : "secondary"}
          aria-pressed={attention}
          onClick={() => setUrlParam("attention", attention ? "" : "1")}
        >
          Needs attention · {attentionCount}
        </Button>
      </div>

      <div className="rounded-md border border-hairline bg-canvas">
        {visible.length === 0 ? (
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
          <InventoryTable stocks={visible.slice(0, count)} companySlug={companySlug} />
        )}
        <InfiniteScrollFooter
          shown={Math.min(count, visible.length)}
          total={visible.length}
          onLoadMore={showMore}
        />
      </div>
    </div>
  );
}
