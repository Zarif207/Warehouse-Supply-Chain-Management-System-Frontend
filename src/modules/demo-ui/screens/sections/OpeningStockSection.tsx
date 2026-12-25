import { PackagePlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { stock } from "../../demo.data";
import { ScreenHeader } from "../../app/ScreenHeader";
import { Panel } from "../../kit/Panel";
import { FinishButton } from "../overlays/FinishModal";
import { AddProductButton } from "../overlays/ProductDrawer";

export function OpeningStockSection() {
  return (
    <>
      <ScreenHeader
        icon={PackagePlus}
        tone="blue"
        title="Opening stock and dues"
        below="Write down what you have today. You do this once."
        actions={<FinishButton />}
      />
      <Panel>
        <div className="@container">
          <div
            className="hidden grid-cols-6 gap-4 border-b border-hairline pb-3 text-caption text-muted @3xl:grid"
            aria-hidden="true"
          >
            <span>Product</span>
            {fields.map((field) => (
              <span key={field.key}>{field.label}</span>
            ))}
            <span className="text-right">Value (BDT)</span>
          </div>
          <ul className="flex flex-col divide-y divide-hairline-soft">
            {stock.map((row) => (
              <StockRow key={row.sku} row={row} />
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AddProductButton />
          <p className="flex items-baseline gap-3 text-body-md text-muted">
            Stock is worth
            <strong className="text-display-md text-ink tabular-nums">BDT 22,620</strong>
          </p>
        </div>
      </Panel>
    </>
  );
}

const fields = [
  { key: "shelf", label: "Shelf" },
  { key: "pieces", label: "Pieces" },
  { key: "cost", label: "Cost of one (BDT)" },
  { key: "batch", label: "Batch" },
] as const;

// One line of a table where it fits, a small form with labels where it does not.
function StockRow(props: { row: (typeof stock)[number] }) {
  const { row } = props;
  return (
    <li className="grid grid-cols-2 gap-x-3 gap-y-4 py-5 @3xl:grid-cols-6 @3xl:items-center @3xl:gap-4 @3xl:py-4">
      <div className="flex flex-col">
        <span className="text-title-md">{row.product}</span>
        <span className="text-body-sm text-muted">{row.sku}</span>
      </div>
      <p className="text-right text-body-md tabular-nums @3xl:order-last">
        <span className="@3xl:sr-only">BDT </span>
        {row.value}
      </p>
      {fields.map((field) => (
        <label key={field.key} className="flex flex-col justify-end gap-2">
          <span className="text-label text-field-label @3xl:sr-only">{field.label}</span>
          <Input
            aria-label={`${field.label}, ${row.product}`}
            defaultValue={row[field.key]}
            inputMode={field.key === "pieces" || field.key === "cost" ? "numeric" : undefined}
          />
        </label>
      ))}
    </li>
  );
}
