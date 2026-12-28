"use client";

import { FilterChips } from "@/components/data-table/FilterChips";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Search } from "lucide-react";
import { useDeferredValue, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { useInventoryProduct } from "@/modules/company/inventory/services/inventory.service.hooks";
import { useProducts } from "@/modules/company/products/services/products.service.hooks";
import { getShelves } from "../warehouse-structure";
import { getHeatStyle, heatStyles, shelfStateLabels, shelfStateStyles } from "../shelf-state";
import { shelfStates, type TShelf, type TWarehouseMap } from "../warehouses.types";
import { ShelfPanel } from "./ShelfPanel";

type TWarehouseMapSectionProps = {
  map: TWarehouseMap;
  base: string;
};

const viewChips = [
  { value: "map", label: "Map" },
  { value: "list", label: "List" },
];
const shadeChips = [
  { value: "state", label: "State" },
  { value: "full", label: "How full" },
];
const fullestShown = 5;

export function WarehouseMapSection(props: TWarehouseMapSectionProps) {
  const { map, base } = props;
  const [view, setView] = useState("map");
  const [shade, setShade] = useState("full");
  const listView = view === "list";
  const isHeat = shade === "full";
  const [shelfId, setShelfId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [productId, setProductId] = useState<string | null>(null);

  const deferred = useDeferredValue(search.trim());
  const productsQuery = useProducts({ query: deferred, status: "active", stock: "all" });
  const matches = deferred ? (productsQuery.data?.pages[0]?.data ?? []).slice(0, 5) : [];
  const stockQuery = useInventoryProduct(productId ?? "");
  const productShelves = new Set(
    (stockQuery.data?.warehouses ?? [])
      .filter((item) => item.warehouse.id === map.warehouse.id)
      .flatMap((item) => item.locations.map((location) => location.shelf.id)),
  );
  const marking = productId !== null && stockQuery.isSuccess;
  const rackShelves = getShelves(map.zones);
  const allShelves = [...rackShelves, ...map.specialLocations];
  const holders = allShelves.filter((shelf) => productShelves.has(shelf.id));
  const fullest = rackShelves
    .filter((shelf) => shelf.pieces > 0)
    .toSorted((a, b) => b.pieces - a.pieces)
    .slice(0, fullestShown);
  const most = fullest[0]?.pieces ?? 0;

  // RCV and Q-01 are not racks, so they keep their state in both views.
  const renderShelf = (shelf: TShelf, isShaded: boolean) => {
    const dimmed = marking && !productShelves.has(shelf.id);
    return (
      <li key={shelf.id}>
        <button
          type="button"
          aria-pressed={shelf.id === shelfId}
          aria-label={`Shelf ${shelf.code}, ${shelfStateLabels[shelf.state]}, ${formatCount(shelf.pieces)} pieces`}
          onClick={() => setShelfId(shelf.id)}
          className={cn(
            "flex min-h-14 w-full flex-col items-start rounded-sm border p-2 text-left text-body-sm",
            isShaded ? getHeatStyle(shelf.pieces, most) : shelfStateStyles[shelf.state],
            dimmed && "opacity-30",
            marking && productShelves.has(shelf.id) && "ring-1 ring-primary ring-offset-2",
            shelf.id === shelfId && "outline-1 outline-offset-2 outline-primary",
          )}
        >
          <span className="text-title-sm">{shelf.code}</span>
          <ShowIf condition={!isShaded}>
            <span className="text-caption">{shelfStateLabels[shelf.state]}</span>
          </ShowIf>
          <span className="text-title-sm">{formatCount(shelf.pieces)} pieces</span>
        </button>
      </li>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <Panel className="flex flex-col gap-3 p-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search a product on the map"
            placeholder="Search a product on the map"
            value={search}
            className="pl-10"
            onChange={(event) => {
              setSearch(event.target.value);
              setProductId(null);
            }}
          />
        </div>
        {matches.length > 0 && !productId && (
          <ul className="flex flex-wrap gap-2">
            {matches.map((product) => (
              <li key={product.id}>
                <Button variant="secondary" size="sm" onClick={() => setProductId(product.id)}>
                  {product.name}
                </Button>
              </li>
            ))}
          </ul>
        )}
        {marking && (
          <p className="text-body-sm" role="status">
            {holders.length === 0
              ? "This product is not on any shelf of this warehouse."
              : `On ${holders.length} ${holders.length === 1 ? "shelf" : "shelves"}: ${holders
                  .map((shelf) => shelf.code)
                  .join(", ")}.`}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterChips chips={viewChips} value={view} onChange={setView} label="Map or list" />
          <FilterChips chips={shadeChips} value={shade} onChange={setShade} label="Shelf colours" />
        </div>
        <p className="text-body-sm text-muted">
          {isHeat
            ? "The darker the shelf, the more pieces on it."
            : "Each shelf shows its state and the pieces on it."}
        </p>
        {isHeat ? (
          <p className="flex flex-wrap items-center gap-2 text-body-sm" aria-label="Map legend">
            <span
              className={cn("inline-block size-4 rounded-sm border", getHeatStyle(0, most))}
              aria-hidden="true"
            />
            Empty
            <span className="ml-3 flex gap-1" aria-hidden="true">
              {heatStyles.map((style) => (
                <span key={style} className={cn("inline-block size-4 rounded-sm border", style)} />
              ))}
            </span>
            Up to {formatCount(most)} pieces
          </p>
        ) : (
          <ul className="flex flex-wrap gap-3 text-body-sm" aria-label="Map legend">
            {shelfStates.map((state) => (
              <li key={state} className="flex items-center gap-2">
                <span
                  className={cn("inline-block size-4 rounded-sm border", shelfStateStyles[state])}
                  aria-hidden="true"
                />
                {shelfStateLabels[state]}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-6">
          {map.zones.length === 0 && (
            <p className="rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
              This warehouse has no zones yet. Add zones, racks and shelves on its structure page.
            </p>
          )}
          {map.zones.map((zone) => (
            <section
              key={zone.id}
              aria-labelledby={`zone-${zone.id}`}
              className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-4"
            >
              <h2 id={`zone-${zone.id}`} className="text-title-md">
                {zone.name}
              </h2>
              <div className="overflow-x-auto">
                {/* A phone stacks the racks; from `sm` they stand where they are on the floor. */}
                <div
                  className={cn(
                    "grid gap-4",
                    listView ? "sm:grid-cols-2" : "sm:w-max sm:grid-cols-(--columns)",
                  )}
                  style={
                    {
                      "--columns": `repeat(${Math.max(1, ...zone.racks.map((rack) => rack.gridX + 1))}, 11rem)`,
                    } as CSSProperties
                  }
                >
                  {[...zone.racks]
                    .sort((a, b) => a.gridY - b.gridY || a.gridX - b.gridX)
                    .map((rack) => (
                      <div
                        key={rack.id}
                        className={cn(
                          "flex flex-col gap-2 rounded-md p-2 shadow-card",
                          !listView && "sm:col-start-(--column) sm:row-start-(--row) sm:w-44",
                        )}
                        style={
                          {
                            "--column": rack.gridX + 1,
                            // Rows count from the zone's own first rack, not from the whole floor.
                            "--row": rack.gridY - Math.min(...zone.racks.map((r) => r.gridY)) + 1,
                          } as CSSProperties
                        }
                      >
                        <h3 className="text-title-sm">Rack {rack.code}</h3>
                        <ul className="grid gap-2">
                          {rack.shelves
                            .toSorted((a, b) => b.code.localeCompare(a.code))
                            .map((shelf) => renderShelf(shelf, isHeat))}
                        </ul>
                      </div>
                    ))}
                </div>
              </div>
            </section>
          ))}
          {map.specialLocations.length > 0 && (
            <section
              aria-labelledby="special-map-heading"
              className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-4"
            >
              <h2 id="special-map-heading" className="text-title-md">
                Receiving and quarantine
              </h2>
              <ul className="grid max-w-md grid-cols-2 gap-2">
                {map.specialLocations.map((shelf) => renderShelf(shelf, false))}
              </ul>
            </section>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <ShowIf condition={isHeat && fullest.length > 0}>
            <Panel className="flex flex-col gap-3 p-5">
              <h2 className="text-title-md">Fullest shelves</h2>
              <ul className="flex flex-col gap-1">
                {fullest.map((shelf) => (
                  <li key={shelf.id}>
                    <button
                      type="button"
                      aria-pressed={shelf.id === shelfId}
                      onClick={() => setShelfId(shelf.id)}
                      className="flex w-full cursor-pointer flex-col gap-1.5 rounded-sm p-2 text-left text-body-sm hover:bg-surface-soft aria-pressed:bg-primary-soft"
                    >
                      <span className="flex justify-between gap-3">
                        <span className="text-title-sm">{shelf.code}</span>
                        <span className="text-muted tabular-nums">
                          {formatCount(shelf.pieces)} pieces
                        </span>
                      </span>
                      <span
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${(shelf.pieces / most) * 100}%` }}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
          </ShowIf>
          {shelfId ? (
            <ShelfPanel key={shelfId} shelfId={shelfId} base={base} />
          ) : (
            <p className="h-fit rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
              Choose a shelf to see its products, batches and quantities.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
