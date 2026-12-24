import { Button } from "@/components/ui/button";
import { formatCount } from "@/lib/formatNumber";
import { formatMoney } from "@/lib/money";
import type { TReceiptSummary } from "../receiving.types";

type TReceiptResultProps = {
  supplierName: string;
  summary: TReceiptSummary;
  saving: boolean;
  onConfirm: () => void;
};

export function ReceiptResult(props: TReceiptResultProps) {
  const { supplierName, summary, saving, onConfirm } = props;
  const orderStatus =
    summary.stillExpected > 0
      ? `Partly received · ${formatCount(summary.stillExpected)} still expected`
      : "Received";

  return (
    <aside className="flex h-fit flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <h2 className="text-title-md">Result</h2>
      <dl className="grid grid-cols-2 gap-3">
        <div className="flex flex-col rounded-md bg-surface-soft p-4">
          <dd className="text-display-md tabular-nums">{formatCount(summary.good)}</dd>
          <dt className="text-body-sm text-muted">good to sell, once on a shelf</dt>
        </div>
        <div className="flex flex-col rounded-md bg-surface-soft p-4">
          <dd className="text-display-md tabular-nums">{formatCount(summary.damaged)}</dd>
          <dt className="text-body-sm text-muted">damaged, to quarantine</dt>
        </div>
      </dl>
      <dl className="flex flex-col gap-3 text-body-sm">
        <div className="flex flex-col">
          <dt className="text-muted">Order status after this</dt>
          <dd className="text-title-sm">{orderStatus}</dd>
        </div>
        <div className="flex flex-col">
          <dt className="text-muted">Owed to {supplierName}</dt>
          <dd className="text-title-sm tabular-nums">
            {formatMoney(summary.owed)} for good pieces
          </dd>
        </div>
      </dl>
      <Button onClick={onConfirm} disabled={saving}>
        {saving ? "Saving…" : "Confirm receipt"}
      </Button>
      <p className="text-body-sm text-muted">
        Good pieces become available only on a shelf. Damaged pieces are never owed to the supplier.
      </p>
    </aside>
  );
}
