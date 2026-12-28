"use client";

import { ArrowLeft, TriangleAlert } from "lucide-react";
import { useState, type ReactNode } from "react";
import { TextField } from "@/components/form/FormField";
import { Panel } from "@/components/Panel";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { SmoothResizeWrapper } from "@/components/reusable-components/layouts/wrapper/smooth-resize/SmoothResizeWrapper";
import { SegmentedControl } from "@/components/SegmentedControl";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { compareMoney, formatMoney } from "@/lib/money";
import type { TPadLine, TPadRow } from "../order-pad";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "back"] as const;
const quickPieces = [12, 24, 48];
const units = [
  { value: "pieces", label: "Pieces" },
  { value: "cartons", label: "Cartons" },
] as const;

type TNumberPadProps = {
  // The line being typed; none until a product is chosen.
  row?: TPadRow;
  isManager: boolean;
  buyingPrice?: string | null;
  onLine: (next: Partial<TPadLine>) => void;
  // The message of the server and the save button.
  children: ReactNode;
};

export function NumberPad(props: TNumberPadProps) {
  const { row, isManager, buyingPrice, onLine, children } = props;
  const typed = row?.typed ?? "";
  const isCartons = row?.isCartons ?? false;
  const cartonSize = row?.product.cartonSize ?? 1;
  const unit = isCartons ? "Cartons" : "Pieces";
  // The first digit replaces a number that was already there, as on a till.
  const [isFresh, setFresh] = useState(true);
  const isBelowCost =
    !!row && !!buyingPrice && !row.priceError && compareMoney(row.unitPrice, buyingPrice) < 0;

  // Digits only, without leading zeros, and short enough to stay a sensible order.
  const type = (next: string) => {
    onLine({ typed: next.replace(/\D/g, "").replace(/^0+/, "").slice(0, 6) });
  };
  const press = (key: (typeof keys)[number]) => {
    setFresh(false);
    if (key === "C") type("");
    else if (key === "back") type(typed.slice(0, -1));
    else type(isFresh ? key : `${typed}${key}`);
  };
  const switchTo = (next: (typeof units)[number]["value"]) => {
    const toCartons = next === "cartons";
    if (!row || toCartons === isCartons) return;
    setFresh(true);
    const count = toCartons ? Math.ceil(row.pieces / cartonSize) : row.pieces;
    onLine({ isCartons: toCartons, typed: count ? String(count) : "" });
  };

  return (
    <Panel className="flex flex-col gap-4 p-4 sm:p-6">
      <div className="flex min-h-12 items-center justify-between gap-3">
        <span className="text-body-sm text-muted">{unit}</span>
        <ShowIf condition={cartonSize > 1}>
          <SegmentedControl
            label="Count in"
            options={[...units]}
            value={isCartons ? "cartons" : "pieces"}
            onChange={switchTo}
          />
        </ShowIf>
      </div>

      <div className="flex items-center gap-3 rounded-lg border border-hairline px-5 py-4 focus-within:ring-4 focus-within:ring-primary-ring">
        <input
          inputMode="none"
          aria-label={row ? `${unit} of ${row.product.name}` : unit}
          placeholder="0"
          disabled={!row}
          value={typed}
          onFocus={(event) => event.target.select()}
          onChange={(event) => {
            setFresh(false);
            type(event.target.value);
          }}
          className="w-full min-w-0 bg-transparent text-6xl font-bold tabular-nums outline-none placeholder:text-muted-soft focus-visible:outline-none"
        />
        <div className="shrink-0 text-right">
          <p className="text-display-sm tabular-nums">{formatMoney(row?.total ?? "0")}</p>
          <ShowIf condition={!!row}>
            <p className="text-caption-sm text-muted tabular-nums">
              {formatCount(row?.pieces ?? 0)} × {formatMoney(row?.unitPrice ?? "0")}
            </p>
          </ShowIf>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            disabled={!row}
            aria-label={key === "C" ? "Clear" : key === "back" ? "Delete the last digit" : key}
            onClick={() => press(key)}
            className={cn(
              "flex h-14 cursor-pointer items-center justify-center rounded-md border border-hairline text-display-sm tabular-nums transition-colors enabled:hover:bg-surface-soft enabled:active:bg-surface-strong disabled:cursor-not-allowed disabled:text-muted-soft md:h-16",
              (key === "C" || key === "back") && "bg-surface-strong",
            )}
          >
            {key === "back" ? <ArrowLeft className="size-5" aria-hidden="true" /> : key}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {quickPieces.map((count) => (
          <button
            key={count}
            type="button"
            disabled={!row}
            onClick={() => {
              setFresh(true);
              onLine({ isCartons: false, typed: String(count) });
            }}
            className="h-10 cursor-pointer rounded-full border border-hairline px-4 text-caption enabled:hover:bg-surface-soft disabled:cursor-not-allowed disabled:text-muted-soft"
          >
            {count} pieces
          </button>
        ))}
      </div>

      {isManager && row ? (
        <TextField
          placeholder="0"
          label="Price of one piece"
          unit="BDT"
          inputMode="decimal"
          value={row.price ?? row.product.sellingPrice}
          error={row.priceError}
          onChange={(price) => onLine({ price: price.trim() })}
        />
      ) : null}

      <SmoothResizeWrapper>
        <div className="flex flex-col gap-2">
          <ShowIf condition={!!row && row.pieces > row.product.available}>
            <Warning>
              Only {formatCount(row?.product.available ?? 0)} in stock. You can still save it.
            </Warning>
          </ShowIf>
          <ShowIf condition={isBelowCost}>
            <Warning>This is below your buying price of {formatMoney(buyingPrice ?? "0")}.</Warning>
          </ShowIf>
        </div>
      </SmoothResizeWrapper>

      {children}
    </Panel>
  );
}

export function Warning(props: { children: ReactNode }) {
  const { children } = props;
  return (
    <p
      role="status"
      className="flex gap-2 rounded-sm bg-warning-soft px-4 py-3 text-body-sm text-warning"
    >
      <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
