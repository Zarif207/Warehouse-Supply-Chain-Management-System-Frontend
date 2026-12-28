import { ProductTile } from "@/components/art/ProductTile";
import { TruckMark } from "@/components/art/TruckMark";
import { Panel } from "@/components/Panel";
import { BaseButton } from "@/components/reusable-components/buttons/BaseButton";
import { formatDate } from "@/lib/formatDate";
import { ShelfArt } from "@/modules/company/inventory/sections/StockOverview";
import type { TTransferSuggestion } from "../transfers.types";

export function TransferSuggestion({
  suggestion,
  onCreate,
  onDismiss,
}: {
  suggestion: TTransferSuggestion;
  onCreate: () => void;
  onDismiss: () => void;
}) {
  return (
    <Panel className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="text-display-sm">A better place for these goods</h2>
          <p className="text-body-sm text-muted">
            {suggestion.product.name}, batch {suggestion.batch.batchNumber}
            {suggestion.batch.expiryDate
              ? `, expires ${formatDate(suggestion.batch.expiryDate)}`
              : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <BaseButton variant="secondary" onClick={onDismiss}>
            Not now
          </BaseButton>
          <BaseButton onClick={onCreate}>Make this transfer</BaseButton>
        </div>
      </div>
      <div className="bg-primary text-on-primary">
        <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-5 pb-3">
          <div>
            <p className="font-semibold">Move to {suggestion.toWarehouse.name}</p>
            <p className="text-display-xl">
              {suggestion.suggestedQuantity}{" "}
              <span className="text-body-sm">
                of {suggestion.available} in {suggestion.fromWarehouse.name}
              </span>
            </p>
          </div>
          <div className="flex max-w-full min-w-0 flex-wrap items-end gap-3">
            <TruckMark first="fill-canvas" second="fill-ink" wheel="stroke-ink" className="w-32" />
            <ShelfArt
              name={suggestion.product.name}
              count={suggestion.suggestedQuantity}
              label="To move"
            />
          </div>
        </div>
        <div className="road h-4" />
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {[
          {
            warehouse: suggestion.fromWarehouse.name,
            sales: suggestion.dailySalesFrom,
            note: "Sells slowly here",
          },
          {
            warehouse: suggestion.toWarehouse.name,
            sales: suggestion.dailySalesTo,
            note: "Sells faster here",
          },
        ].map((item) => (
          <div key={item.warehouse} className="flex items-center gap-3 rounded-md p-3 shadow-card">
            <ProductTile name={suggestion.product.name} className="size-11" />
            <div className="flex-1">
              <p className="font-semibold">{item.warehouse}</p>
              <p className="text-caption-sm text-muted">{item.note}</p>
            </div>
            <p className="text-title-md">
              {item.sales} <span className="text-caption-sm text-muted">a day</span>
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
