import { Check, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { getDoneCount } from "../picking-scan";
import type { TPickItem } from "../picking.types";

type TPickListProps = {
  items: TPickItem[];
  currentId: string | undefined;
};

export function PickList(props: TPickListProps) {
  const { items, currentId } = props;
  const done = getDoneCount(items);
  const percent = Math.round((done / items.length) * 100);

  return (
    <section className="flex flex-col gap-4 rounded-md border border-hairline bg-canvas p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-title-md">Pick list</h2>
        <span className="text-body-sm text-muted">
          {done} of {items.length} done
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Pick list progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-2 overflow-hidden rounded-full bg-surface-strong"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
      </div>
      <ol className="flex flex-col gap-2">
        {items.map((item, index) => (
          <li
            key={item.id}
            aria-current={item.id === currentId ? "step" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md border px-3 py-2 text-body-sm",
              item.id === currentId ? "border-ink bg-surface-soft" : "border-hairline",
              item.status !== "todo" && "text-muted",
            )}
          >
            <StatusMark status={item.status} position={index + 1} />
            <span className="w-16 shrink-0 text-title-sm tabular-nums">{item.shelf}</span>
            <span className="min-w-0 flex-1 truncate">
              {item.productName} × {formatCount(item.quantity)}
            </span>
            <span className="hidden shrink-0 sm:inline">
              {item.orders.map((order) => order.orderNumber).join(", ")}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

type TStatusMarkProps = {
  status: TPickItem["status"];
  position: number;
};

function StatusMark(props: TStatusMarkProps) {
  const { status, position } = props;
  if (status === "picked") {
    return (
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-canvas">
        <Check className="size-4" aria-label="Picked" />
      </span>
    );
  }
  if (status === "missing") {
    return (
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-error-soft text-error-strong">
        <TriangleAlert className="size-4" aria-label="Reported missing" />
      </span>
    );
  }
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-hairline text-badge">
      {position}
    </span>
  );
}
