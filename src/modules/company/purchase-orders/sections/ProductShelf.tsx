"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { PackArt } from "@/components/art/PackArt";
import { SearchField } from "@/components/data-table/SearchField";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { CustomSuspense } from "@/components/reusable-components/layouts/wrapper/CustomSuspense";
import { NoResultFoundWrapper } from "@/components/reusable-components/placeholder/NoResultFoundWrapper";
import { SegmentedControl } from "@/components/SegmentedControl";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { useSupplier } from "@/modules/company/suppliers/services/suppliers.service.hooks";
import type { TBasketLine, TReadLine, TShelfProduct } from "../basket";
import { useBuyingPrices, useProductLookup } from "../services/purchase-orders.service.hooks";

type TLineActions = {
  onLine: (productId: string, next: Partial<TBasketLine>) => void;
  onRemove: (productId: string) => void;
};

type TProductShelfProps = TLineActions & {
  supplier: ReturnType<typeof useSupplier>;
  // What this supplier sells.
  sold: TShelfProduct[];
  isStockPending: boolean;
  warehouseId: string;
  warehouseName: string;
  lines: TReadLine[];
  onAdd: (product: TShelfProduct) => void;
};

export function ProductShelf(props: TProductShelfProps) {
  const { supplier, sold, isStockPending, warehouseId, warehouseName, lines } = props;
  const { onAdd, onLine, onRemove } = props;
  const [term, setTerm] = useState("");
  const sellsNothing = supplier.data !== undefined && sold.length === 0;
  // A supplier without products: any product of the company can be ordered from them.
  const everything = useProductLookup(sellsNothing ? warehouseId : "", term);
  const prices = useBuyingPrices(sellsNothing, term);

  if (supplier.error) {
    return (
      <Panel>
        <ErrorState error={supplier.error} onRetry={() => supplier.refetch()} />
      </Panel>
    );
  }

  const needle = term.trim().toLowerCase();
  const found: TShelfProduct[] = sellsNothing
    ? (everything.data ?? []).map((product) => ({
        ...product,
        buyingPrice: prices.data?.find((item) => item.id === product.id)?.buyingPrice ?? undefined,
      }))
    : sold.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(needle));
  const isLoading =
    supplier.isPending ||
    isStockPending ||
    (sellsNothing && (everything.isPending || prices.isLoading));
  const name = supplier.data?.name ?? "the supplier";

  return (
    <Panel className="flex flex-col gap-4 p-4" aria-label="Products">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 className="text-title-md">What {name} sells to you</h2>
          <ShowIf condition={sellsNothing}>
            <p className="text-body-sm text-muted">
              No products are linked to them yet, so all your products are here.
            </p>
          </ShowIf>
        </div>
        <SearchField value={term} onSearch={setTerm} placeholder="Search" className="md:w-64" />
      </div>
      <CustomSuspense isLoading={isLoading} fallback={<ShelfSkeleton />}>
        <NoResultFoundWrapper
          data={found}
          fallback={
            <Panel>
              <EmptyState
                title={needle ? "Nothing matches" : "No products yet"}
                description={needle ? "Try another word." : "Add a product first."}
              />
            </Panel>
          }
        >
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {found.map((product) => (
              <li key={product.id}>
                <ProductCard
                  product={product}
                  warehouseName={warehouseName}
                  line={lines.find((line) => line.productId === product.id)}
                  onAdd={onAdd}
                  onLine={onLine}
                  onRemove={onRemove}
                />
              </li>
            ))}
          </ul>
        </NoResultFoundWrapper>
      </CustomSuspense>
    </Panel>
  );
}

type TProductCardProps = TLineActions & {
  product: TShelfProduct;
  warehouseName: string;
  line?: TReadLine;
  onAdd: (product: TShelfProduct) => void;
};

function ProductCard(props: TProductCardProps) {
  const { product, warehouseName, line, onAdd, onLine, onRemove } = props;
  const { available, buyingPrice } = product;
  const tone = toneOf(product.name);
  const isOut = available !== undefined && available <= 0;
  const isCounted = available !== undefined && !isOut;
  const stock = isCounted ? formatCount(available) : isOut ? "None left" : "Stock unknown";
  const price = buyingPrice ? formatMoney(buyingPrice) : "";

  return (
    <article
      aria-label={product.name}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-md shadow-card",
        line ? "bg-primary-soft" : "bg-canvas",
      )}
    >
      <div
        className={cn("flex h-52 flex-col justify-end gap-5 px-4 pb-5 xl:h-80", tone.ground)}
        aria-hidden="true"
      >
        {[4, 3].map((count) => (
          <div
            key={count}
            className="flex items-end justify-around pb-2 relative after:absolute after:inset-x-0 after:bottom-0 after:h-1.5 after:rounded-full after:bg-white pb-1"
          >
            {Array.from({ length: count }, (_, index) => (
              <PackArt
                key={index}
                kind={packKindOf(product.name)}
                className={cn(count === 3 && index === 1 ? "size-16" : "size-10", tone.art)}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex min-h-52 flex-1 flex-col justify-between gap-3 p-3 sm:p-4">
        <div>
          <h3 className="text-title-sm font-semibold break-words">{product.name}</h3>
          <p
            className={cn(
              "text-caption-sm",
              isOut ? "font-semibold text-error-strong" : "text-muted",
            )}
          >
            {price ? `${price} each` : "Price not set"}
          </p>
          <p className="flex flex-wrap items-baseline gap-x-2 py-5">
            <span className="text-display-md">{stock}</span>
            <ShowIf condition={isCounted}>
              <span className="text-body-sm text-muted">free in {warehouseName}</span>
            </ShowIf>
          </p>
        </div>
        {line ? (
          <Quantity line={line} onLine={onLine} onRemove={onRemove} />
        ) : (
          <BaseButton
            variant="secondary"
            size="sm"
            aria-label={`Add ${product.name}`}
            onClick={() => onAdd(product)}
          >
            <Plus aria-hidden="true" />
            Add
          </BaseButton>
        )}
      </div>
    </article>
  );
}

const units = [
  { value: "pieces", label: "Pieces" },
  { value: "cartons", label: "Cartons" },
] as const;

// How many of one product: by the piece, or by the full carton.
function Quantity(props: TLineActions & { line: TReadLine }) {
  const { line, onLine, onRemove } = props;
  const { productId, quantity, isCartons, cartonSize, pieces, name } = line;
  const count = Number(quantity);

  const step = (by: number) => {
    const next = (Number.isInteger(count) ? count : 0) + by;
    if (next < 1) onRemove(productId);
    else onLine(productId, { quantity: String(next) });
  };
  const switchTo = (unit: (typeof units)[number]["value"]) => {
    const toCartons = unit === "cartons";
    if (toCartons === isCartons) return;
    const next = toCartons ? Math.max(1, Math.ceil(pieces / cartonSize)) : pieces || cartonSize;
    onLine(productId, { isCartons: toCartons, quantity: String(next) });
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex h-12 w-full items-center overflow-hidden rounded-full border border-border-strong focus-within:border-primary">
        <button
          type="button"
          aria-label={`One ${isCartons ? "carton" : "piece"} less of ${name}`}
          onClick={() => step(-1)}
          className="flex h-full w-11 shrink-0 cursor-pointer items-center justify-center hover:bg-surface-strong"
        >
          <Minus className="size-4" aria-hidden="true" />
        </button>
        <input
          placeholder="0"
          inputMode="numeric"
          aria-label={`${isCartons ? "Cartons" : "Pieces"} of ${name}`}
          value={quantity}
          onChange={(event) =>
            onLine(productId, { quantity: event.target.value.replace(/\D/g, "").slice(0, 7) })
          }
          className="h-full w-full min-w-0 border-x border-hairline text-center text-title-md tabular-nums outline-none"
        />
        <button
          type="button"
          aria-label={`One ${isCartons ? "carton" : "piece"} more of ${name}`}
          onClick={() => step(1)}
          className="flex h-full w-11 shrink-0 cursor-pointer items-center justify-center hover:bg-surface-strong"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </div>
      <ShowIf condition={cartonSize > 1}>
        <SegmentedControl
          label={`Count ${name} in`}
          options={[...units]}
          value={isCartons ? "cartons" : "pieces"}
          onChange={switchTo}
        />
        <ShowIf condition={isCartons}>
          <p className="text-caption-sm text-muted">
            {formatCount(pieces)} pieces, {cartonSize} in a carton
          </p>
        </ShowIf>
      </ShowIf>
    </div>
  );
}

function ShelfSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <Skeleton key={index} className="h-64 rounded-md" />
      ))}
    </div>
  );
}
