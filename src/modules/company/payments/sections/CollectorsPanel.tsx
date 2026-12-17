import { Button } from "@/components/ui/button";
import { formatBdt } from "@/lib/formatNumber";
import type { TCollector } from "../payments.types";

type TCollectorsPanelProps = {
  collectors: TCollector[];
  // Only a manager or the owner confirms that money was handed in.
  canConfirm: boolean;
  onConfirm: (collector: TCollector) => void;
};

export function CollectorsPanel(props: TCollectorsPanelProps) {
  const { collectors, canConfirm, onConfirm } = props;

  return (
    <section className="flex flex-col gap-3 rounded-md border border-hairline bg-canvas p-6">
      <h2 className="text-title-md">Money with collectors</h2>
      <p className="text-body-sm text-muted">
        Collected by staff or an SR, but not handed in to a manager yet.
      </p>
      {collectors.length === 0 ? (
        <p className="text-body-sm text-muted">Everything collected has been handed in.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {collectors.map((collector) => (
            <li key={collector.id} className="flex items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="text-title-sm">{collector.name}</span>
                <span className="text-body-sm text-muted">{collector.detail}</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-title-sm tabular-nums">{formatBdt(collector.amount)}</span>
                {canConfirm && (
                  <Button size="sm" variant="secondary" onClick={() => onConfirm(collector)}>
                    Confirm handed in
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
