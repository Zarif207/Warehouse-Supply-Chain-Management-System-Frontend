import { cn } from "@/lib/cn";
import {
  formatLate,
  formatOrderDate,
} from "@/modules/company/purchase-orders/purchase-order-status";
import type { TArrival } from "../receiving.types";

type TArrivalQueueProps = {
  arrivals: TArrival[];
  selectedId: string;
  onSelect: (id: string) => void;
};

// Short text for the queue card: how late the order is, or when the supplier promised it.
function getNote(arrival: TArrival) {
  if (arrival.lateDays > 0) return formatLate(arrival.lateDays);
  if (arrival.status === "PARTLY_RECEIVED") return "Partly received";
  if (arrival.promisedDeliveryDate) {
    return `Promised ${formatOrderDate(arrival.promisedDeliveryDate)}`;
  }
  return "Accepted";
}

export function ArrivalQueue(props: TArrivalQueueProps) {
  const { arrivals, selectedId, onSelect } = props;

  return (
    <ul aria-label="Deliveries waiting" className="grid gap-3 md:grid-cols-3">
      {arrivals.map((arrival) => {
        const isSelected = arrival.purchaseOrder.id === selectedId;
        return (
          <li key={arrival.purchaseOrder.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(arrival.purchaseOrder.id)}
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
                  arrival.lateDays > 0 ? "text-error-strong" : "text-muted",
                )}
              >
                {getNote(arrival)}
              </span>
              <span className="text-title-sm">
                {arrival.purchaseOrder.poNumber} · {arrival.supplier.name}
              </span>
              <span className="text-body-sm text-muted">
                {arrival.lines.length} {arrival.lines.length === 1 ? "line" : "lines"} ·{" "}
                {arrival.warehouse.name}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
