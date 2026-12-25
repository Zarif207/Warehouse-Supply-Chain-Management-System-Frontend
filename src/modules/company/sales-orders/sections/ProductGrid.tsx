"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { PackArt } from "@/components/art/PackArt";
import { SearchField } from "@/components/data-table/SearchField";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPadRow } from "../order-pad";
import type { TProductLookup } from "../sales-orders.types";
import { useProductLookup } from "../services/sales-orders.service.hooks";

type TProductGridProps = {
  warehouseId: string;
  rows: TPadRow[];
  onSet: (product: TProductLookup, pieces: number) => void;
  onOpen: (productId: string) => void;
  onDone: () => void;
};

// Every product of the sending warehouse, to search, scan and add.
export function ProductGrid(props: TProductGridProps) {
  const { warehouseId, rows, onSet, onOpen, onDone } = props;
  const [term, setTerm] = useState("");
  const all = useProductLookup(warehouseId);
  const found = useProductLookup(warehouseId, term);
  const products = found.data ?? [];

  // A scanner types the code and presses Enter, so an exact barcode adds the product.
  const search = (next: string) => {
    const scanned = (all.data ?? []).find((product) => next !== "" && product.barcode === next);
    if (!scanned) return setTerm(next);
    const row = rows.find((item) => item.productId === scanned.id);
    onSet(scanned, (row?.pieces ?? 0) + 1);
  };

  return (
    <section aria-label="Products" className="flex min-w-0 flex-col gap-4 lg:col-span-2">
      <Panel className="flex flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <h2 className="text-display-sm">Add products</h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchField
            value={term}
            onSearch={search}
            placeholder="Search or scan a product"
            className="sm:w-72"
          />
          <BaseButton variant="secondary" onClick={onDone}>
            Back to the number
          </BaseButton>
        </div>
      </Panel>
      {found.error ? (
        <Panel>
          <ErrorState error={found.error} onRetry={() => found.refetch()} />
        </Panel>
      ) : (
        <CustomSuspense isLoading={found.isPending} fallback={<GridSkeleton />}>
          <NoResultFoundWrapper
            data={products}
            fallback={
              <Panel>
                <EmptyState
                  title={term ? "No product found" : "No products yet"}
                  description={term ? "Try another word." : "Add a product first."}
                />
              </Panel>
            }
          >
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    row={rows.find((row) => row.productId === product.id)}
                    onSet={onSet}
                    onOpen={onOpen}
                  />
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </section>
  );
}

type TProductCardProps = Pick<TProductGridProps, "onSet" | "onOpen"> & {
  product: TProductLookup;
  row?: TPadRow;
};

function ProductCard(props: TProductCardProps) {
  const { product, row, onSet, onOpen } = props;
  const tone = toneOf(product.name);
  const pieces = row?.pieces ?? 0;

  return (
    <article
      aria-label={product.name}
      className={cn(
        "flex h-full flex-col gap-3 rounded-md border bg-canvas p-3",
        row ? "border-ink ring-1 ring-ink" : "border-hairline",
      )}
    >
      <div className="flex h-24 items-center justify-center rounded-sm bg-surface-soft sm:h-28">
        <PackArt kind={packKindOf(product.name)} className={cn("size-16", tone.art)} />
      </div>
      <div className="flex-1">
        <h3 className="text-title-sm font-semibold break-words">{product.name}</h3>
        <p className="text-caption-sm text-muted">{formatCount(product.available)} in stock</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-title-sm font-semibold tabular-nums">
          {formatMoney(product.sellingPrice)}
        </span>
        {row ? (
          <div className="flex h-10 items-center rounded-full bg-ink text-canvas">
            <button
              type="button"
              aria-label={`One less of ${product.name}`}
              onClick={() => onSet(product, pieces - 1)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Type the number of ${product.name}`}
              onClick={() => onOpen(product.id)}
              className="min-w-8 cursor-pointer text-center text-title-sm font-semibold tabular-nums"
            >
              {formatCount(pieces)}
            </button>
            <button
              type="button"
              aria-label={`One more of ${product.name}`}
              onClick={() => onSet(product, pieces + 1)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <BaseButton
            variant="secondary"
            size="icon"
            aria-label={`Add ${product.name}`}
            onClick={() => onSet(product, 1)}
          >
            <Plus aria-hidden="true" />
          </BaseButton>
        )}
      </div>
    </article>
  );
}

function GridSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4"
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="h-60 rounded-md" />
      ))}
    </div>
  );
}
