"use client";

import { Search } from "lucide-react";
import { useDeferredValue, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { useInventoryProduct } from "@/modules/company/inventory/services/inventory.service.hooks";
import { useProducts } from "@/modules/company/products/services/products.service.hooks";
import { getShelves } from "../warehouse-structure";
import { shelfStateLabels, shelfStateStyles } from "../shelf-state";
import { shelfStates, type TShelf, type TWarehouseMap } from "../warehouses.types";
import { ShelfPanel } from "./ShelfPanel";

type TWarehouseMapSectionProps = {
  map: TWarehouseMap;
  base: string;
};

export function WarehouseMapSection(props: TWarehouseMapSectionProps) {
  const { map, base } = props;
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
  const allShelves = [...getShelves(map.zones), ...map.specialLocations];
  const holders = allShelves.filter((shelf) => productShelves.has(shelf.id));

  const renderShelf = (shelf: TShelf) => {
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
            shelfStateStyles[shelf.state],
            dimmed && "opacity-30",
            marking && productShelves.has(shelf.id) && "ring-2 ring-ink",
            shelf.id === shelfId && "outline-2 outline-offset-2 outline-ink",
          )}
        >
          <span className="text-title-sm">{shelf.code}</span>
          <span className="text-caption">{shelfStateLabels[shelf.state]}</span>
        </button>
      </li>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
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
      </div>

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
              <div className="flex flex-wrap gap-4">
                {[...zone.racks]
                  .sort((a, b) => a.gridY - b.gridY || a.gridX - b.gridX)
                  .map((rack) => (
                    <div key={rack.id} className="flex w-44 flex-col gap-2">
                      <h3 className="text-title-sm">Rack {rack.code}</h3>
                      <ul className="grid grid-cols-2 gap-2">{rack.shelves.map(renderShelf)}</ul>
                    </div>
                  ))}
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
                {map.specialLocations.map(renderShelf)}
              </ul>
            </section>
          )}
        </div>
        {shelfId ? (
          <ShelfPanel key={shelfId} shelfId={shelfId} base={base} />
        ) : (
          <p className="h-fit rounded-md border border-hairline bg-canvas p-6 text-body-sm text-muted">
            Choose a shelf to see its products, batches and quantities.
          </p>
        )}
      </div>
    </div>
  );
}
