"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { PackArt } from "@/components/art/PackArt";
import { SearchField } from "@/components/data-table/SearchField";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { SegmentedControl } from "@/components/SegmentedControl";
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
  warehouseName: string;
  onLine: (productId: string, next: { typed?: string; isCartons?: boolean }) => void;
};

// Every product of the sending warehouse, to search, scan and add.
export function ProductGrid(props: TProductGridProps) {
  const { warehouseId, warehouseName, rows, onSet, onOpen, onLine } = props;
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
    <Panel aria-label="Products" className="flex min-w-0 flex-col gap-4 p-4 lg:col-span-2">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-title-md">What {warehouseName || "the warehouse"} has</h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchField
            value={term}
            onSearch={search}
            placeholder="Search or scan a product"
            className="sm:w-72"
          />
        </div>
      </div>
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
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {products.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    row={rows.find((row) => row.productId === product.id)}
                    onSet={onSet}
                    onOpen={onOpen}
                    onLine={onLine}
                  />
                </li>
              ))}
            </ul>
          </NoResultFoundWrapper>
        </CustomSuspense>
      )}
    </Panel>
  );
}

type TProductCardProps = Pick<TProductGridProps, "onSet" | "onOpen" | "onLine"> & {
  product: TProductLookup;
  row?: TPadRow;
};

function ProductCard(props: TProductCardProps) {
  const { product, row, onSet, onOpen, onLine } = props;
  const tone = toneOf(product.name);
  const pieces = row?.pieces ?? 0;

  const count = Number(row?.typed ?? 0);
  const isCartons = row?.isCartons ?? false;
  const step = (by: number) => {
    if (!row) return onSet(product, 1);
    if (count + by <= 0) return onSet(product, 0);
    onLine(product.id, {
      typed: String(
        Math.min(count + by, Math.floor(1_000_000 / (isCartons ? product.cartonSize : 1))),
      ),
    });
  };
  return (
    <article
      aria-label={product.name}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-md shadow-card",
        row ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      <div
        className={cn("flex h-36 items-end justify-center gap-2 px-3 pb-4", tone.ground)}
        aria-hidden="true"
      >
        {[0, 1, 2].map((index) => (
          <PackArt
            key={index}
            kind={packKindOf(product.name)}
            className={cn(index === 1 ? "size-20" : "size-12", tone.art)}
          />
        ))}
      </div>
      <div className="flex min-h-40 flex-1 flex-col gap-3 p-3">
        <div className="flex-1">
          <h3 className="font-semibold">{product.name}</h3>
          <div className="flex flex-wrap justify-between gap-1 text-caption-sm text-muted">
            <span>{formatMoney(product.sellingPrice)} each</span>
            <span>
              <strong className="text-title-md text-ink">{formatCount(product.available)}</strong>{" "}
              in stock
            </span>
          </div>
        </div>
        {row ? (
          <>
            <div className="flex h-10 items-center rounded-full border border-hairline bg-canvas">
              <BaseButton
                size="icon"
                variant="ghost"
                aria-label={`One less of ${product.name}`}
                onClick={() => step(-1)}
              >
                <Minus />
              </BaseButton>
              <BaseButton
                variant="ghost"
                className="flex-1"
                aria-label={`Type the number of ${product.name}`}
                onClick={() => onOpen(product.id)}
              >
                {formatCount(count)}
              </BaseButton>
              <BaseButton
                size="icon"
                variant="ghost"
                aria-label={`One more of ${product.name}`}
                onClick={() => step(1)}
              >
                <Plus />
              </BaseButton>
            </div>
            {product.cartonSize > 1 ? (
              <div className="flex flex-wrap items-center justify-between gap-1">
                <SegmentedControl
                  label="Count in"
                  options={[
                    { value: "pieces", label: "Pieces" },
                    { value: "cartons", label: "Cartons" },
                  ]}
                  value={isCartons ? "cartons" : "pieces"}
                  onChange={(unit) =>
                    onLine(product.id, {
                      isCartons: unit === "cartons",
                      typed: String(
                        unit === "cartons" ? Math.ceil(pieces / product.cartonSize) : pieces,
                      ),
                    })
                  }
                />
                <span className="text-caption-sm text-muted">{formatCount(pieces)} pieces</span>
              </div>
            ) : null}
          </>
        ) : (
          <BaseButton variant="secondary" onClick={() => onSet(product, 1)}>
            <Plus />
            Add
          </BaseButton>
        )}
      </div>
    </article>
  );
}

function GridSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-3 md:grid-cols-3"
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="h-60 rounded-md" />
      ))}
    </div>
  );
}
