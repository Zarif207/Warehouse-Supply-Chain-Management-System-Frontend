import { cn } from "@/lib/cn";
import type { TArrival } from "../receiving.types";

type TArrivalQueueProps = {
  arrivals: TArrival[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function ArrivalQueue(props: TArrivalQueueProps) {
  const { arrivals, selectedId, onSelect } = props;

  return (
    <ul aria-label="Deliveries waiting" className="grid gap-3 md:grid-cols-3">
      {arrivals.map((arrival) => {
        const isSelected = arrival.id === selectedId;
        return (
          <li key={arrival.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(arrival.id)}
              className={cn(
                "flex h-full w-full flex-col gap-1 rounded-md border p-4 text-left",
                isSelected
                  ? "border-ink bg-surface-soft"
                  : "border-hairline bg-canvas hover:border-ink",
              )}
            >
              <span
                className={cn(
                  "text-caption",
                  arrival.tone === "late" ? "text-error-strong" : "text-muted",
                )}
              >
                {arrival.note}
              </span>
              <span className="text-title-sm">
                {arrival.poNumber} · {arrival.supplierName}
              </span>
              <span className="text-body-sm text-muted">
                {arrival.lines.length} {arrival.lines.length === 1 ? "line" : "lines"} ·{" "}
                {arrival.warehouseName}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
