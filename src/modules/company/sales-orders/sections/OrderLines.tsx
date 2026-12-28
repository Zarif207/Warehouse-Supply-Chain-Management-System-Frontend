"use client";

import { X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPadRow } from "../order-pad";

type TOrderLinesProps = {
  rows: TPadRow[];
  onSelect: (productId: string) => void;
  onRemove: (productId: string) => void;
  onPrice?: (productId: string, price: string) => void;
};

// The lines as a list: in the side panel of the grid and in the drawer on a phone.
export function OrderLines(props: TOrderLinesProps) {
  const { rows, onSelect, onRemove, onPrice } = props;

  return (
    <ul className="flex flex-col gap-1">
      {rows.map((row) => (
        <li key={row.productId} className="border-b border-hairline-soft pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(row.productId)}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-md p-2 text-left hover:bg-surface-soft"
            >
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-sm",
                  toneOf(row.product.name).ground,
                )}
              >
                <PackArt
                  kind={packKindOf(row.product.name)}
                  className={cn("size-8", toneOf(row.product.name).art)}
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-title-sm font-semibold">
                  {row.product.name}
                </span>
                <span className="block text-body-sm text-muted tabular-nums">
                  {formatCount(row.pieces)} × {formatMoney(row.unitPrice)}
                </span>
              </span>
              <span className="text-title-sm font-semibold tabular-nums">
                {formatMoney(row.total)}
              </span>
            </button>
            <button
              type="button"
              aria-label={`Take ${row.product.name} off the order`}
              onClick={() => onRemove(row.productId)}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-strong hover:text-ink"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          {onPrice ? (
            <label className="flex items-center justify-between gap-2 px-2 text-body-sm text-muted">
              Price of one piece
              <input
                placeholder="0"
                aria-label={`Price of one piece of ${row.product.name}`}
                inputMode="decimal"
                value={row.price ?? row.product.sellingPrice}
                onChange={(event) => onPrice(row.productId, event.target.value)}
                className="w-32 rounded-full border border-hairline px-3 py-2 text-ink"
              />
            </label>
          ) : null}
          {onPrice && row.priceError ? (
            <p className="text-caption-sm text-error-strong">{row.priceError}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
