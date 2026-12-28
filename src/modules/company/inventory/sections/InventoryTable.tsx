import { ProductTile } from "@/components/art/ProductTile";
import { StatusPill } from "@/components/status/StatusPill";
import { cn } from "@/lib/cn";
import { formatDayMonth } from "@/lib/formatDate";
import { formatCount } from "@/lib/formatNumber";
import type { TInventoryRow } from "../inventory.types";

export function inventoryRowKey(row: TInventoryRow) {
  return `${row.product.id}-${row.warehouse.id}`;
}
export function InventoryTable(props: {
  rows: TInventoryRow[];
  selectedKey?: string;
  onChoose: (row: TInventoryRow) => void;
  multipleWarehouses: boolean;
}) {
  const { rows, selectedKey, onChoose, multipleWarehouses } = props;
  return (
    <ul className="flex flex-col gap-1">
      {rows.map((row) => (
        <li key={inventoryRowKey(row)}>
          <button
            type="button"
            aria-pressed={inventoryRowKey(row) === selectedKey}
            onClick={() => onChoose(row)}
            className={cn(
              "flex w-full items-center gap-3 rounded-md p-3 text-left hover:bg-surface-soft",
              inventoryRowKey(row) === selectedKey && "bg-primary-soft",
            )}
          >
            <ProductTile name={row.product.name} className="size-11" />
            <div className="min-w-0 flex-1">
              <p className="text-body-sm font-semibold">{row.product.name}</p>
              <div className="flex flex-wrap items-center gap-1.5 text-caption-sm text-muted">
                {row.product.sku}
                {multipleWarehouses ? ` · ${row.warehouse.name}` : ""}
                {row.available <= 0 ? (
                  <StatusPill tone="waiting">None left</StatusPill>
                ) : row.isLow ? (
                  <StatusPill tone="waiting">Low</StatusPill>
                ) : null}
                {row.isExpiringSoon && row.nextExpiryDate ? (
                  <StatusPill tone="waiting">
                    Expires {formatDayMonth(row.nextExpiryDate)}
                  </StatusPill>
                ) : null}
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold tabular-nums">{formatCount(row.available)}</p>
              <p className="text-caption-sm text-muted">free</p>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}
