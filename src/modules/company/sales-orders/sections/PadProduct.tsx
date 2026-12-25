"use client";

import { Plus, Search } from "lucide-react";
import type { ReactNode } from "react";
import { PackArt } from "@/components/art/PackArt";
import { Avatar } from "@/components/Avatar";
import { EmptyState } from "@/components/EmptyState";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPadRow } from "../order-pad";
import type { TOrderShop } from "../sales-orders.types";

type TPadProductProps = {
  shop?: TOrderShop;
  // "Bring it on Sunday, 20 December".
  delivery: ReactNode;
  warehouseName: string;
  rows: TPadRow[];
  active?: TPadRow;
  onShop: () => void;
  onDelivery: () => void;
  onFind: () => void;
  onSelect: (productId: string) => void;
  onRemove: (productId: string) => void;
  // The lines of the order live in a drawer on a phone.
  onLines: () => void;
};

export function PadProduct(props: TPadProductProps) {
  const { shop, delivery, warehouseName, rows, active, onShop, onDelivery } = props;
  const { onFind, onSelect, onRemove, onLines } = props;
  const tone = toneOf(active?.product.name ?? "");

  return (
    <section
      aria-label="Product"
      className={cn(
        "flex min-w-0 flex-col gap-5 rounded-md border border-hairline-soft p-4 sm:p-6 lg:col-span-2",
        active ? tone.ground : "bg-canvas",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            aria-label={shop ? `${shop.name}. Change the shop` : "Choose a shop"}
            onClick={onShop}
            className="shrink-0 cursor-pointer rounded-full"
          >
            <Avatar
              name={shop?.name ?? "?"}
              className={cn("size-12", shop && [toneOf(shop.name).ground, toneOf(shop.name).art])}
            />
          </button>
          <div className="min-w-0">
            <button
              type="button"
              onClick={onShop}
              className="block max-w-full cursor-pointer truncate text-title-md underline-offset-4 hover:underline"
            >
              {shop?.name ?? "Choose a shop"}
            </button>
            <button
              type="button"
              onClick={onDelivery}
              className="block cursor-pointer text-left text-body-sm underline-offset-4 hover:underline"
            >
              {delivery}
            </button>
          </div>
        </div>
        <ShowIf condition={!!active}>
          <BaseButton variant="secondary" size="sm" onClick={onFind}>
            <Search aria-hidden="true" />
            Other product
          </BaseButton>
        </ShowIf>
      </div>

      {active ? (
        <div className="flex flex-1 items-center gap-4 md:flex-col md:justify-center md:gap-6 md:py-8 xl:flex-row">
          <PackArt
            kind={packKindOf(active.product.name)}
            className={cn("size-16 shrink-0 md:size-56", tone.art)}
          />
          <div className="min-w-0 md:text-center xl:text-left">
            <h2 className="text-title-md break-words md:text-display-xl">{active.product.name}</h2>
            <p className="text-body-sm md:text-title-sm">
              {formatMoney(active.unitPrice)} for one piece
            </p>
            <p className="text-body-sm md:text-title-sm">
              {formatCount(active.product.available)} in stock in {warehouseName}
            </p>
            <ShowIf condition={active.product.cartonSize > 1}>
              <p className="text-body-sm md:text-title-sm">
                {active.product.cartonSize} in a carton
              </p>
            </ShowIf>
          </div>
        </div>
      ) : (
        <EmptyState
          className="flex-1"
          icon={Search}
          title="Type or scan the first product"
          action={
            <BaseButton onClick={onFind}>
              <Search aria-hidden="true" />
              Find a product
            </BaseButton>
          }
        />
      )}

      <ShowIf condition={rows.length > 0}>
        <div className="flex flex-col gap-2 max-md:hidden">
          <p className="text-body-sm font-semibold">In this order</p>
          <ul className="flex flex-wrap gap-3">
            {rows.map((row) => (
              <li key={row.productId}>
                <button
                  type="button"
                  aria-pressed={row.productId === active?.productId}
                  onClick={() => onSelect(row.productId)}
                  className={cn(
                    "flex h-full cursor-pointer items-center gap-3 rounded-md border bg-canvas py-2 pr-4 pl-2 text-left",
                    row.productId === active?.productId
                      ? "border-ink ring-1 ring-ink"
                      : "border-hairline hover:border-ink",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-sm",
                      toneOf(row.product.name).ground,
                    )}
                  >
                    <PackArt
                      kind={packKindOf(row.product.name)}
                      className={cn("size-8", toneOf(row.product.name).art)}
                    />
                  </span>
                  <span>
                    <span className="block text-title-sm font-semibold">
                      {formatCount(row.pieces)} {row.product.name}
                    </span>
                    <span className="block text-body-sm text-muted tabular-nums">
                      {formatMoney(row.total)}
                    </span>
                  </span>
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onFind}
                className="flex h-full min-h-16 cursor-pointer items-center gap-2 rounded-md border border-dashed border-border-strong px-5 text-title-sm font-semibold hover:border-ink"
              >
                <Plus className="size-4" aria-hidden="true" />
                Add another product
              </button>
            </li>
          </ul>
          <ShowIf condition={!!active}>
            <button
              type="button"
              onClick={() => active && onRemove(active.productId)}
              className="w-fit cursor-pointer text-body-sm underline underline-offset-4"
            >
              Take {active?.product.name} off the order
            </button>
          </ShowIf>
        </div>
        <BaseButton variant="secondary" className="md:hidden" onClick={onLines}>
          In this order ({rows.length})
        </BaseButton>
      </ShowIf>
    </section>
  );
}
