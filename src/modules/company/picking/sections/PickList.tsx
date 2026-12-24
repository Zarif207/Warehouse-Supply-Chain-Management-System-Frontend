import { Check, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { getDoneCount } from "../picking-scan";
import type { TPickItem } from "../picking.types";
import { useResolveMissing } from "../services/picking.service.hooks";

type TPickListProps = {
  items: TPickItem[];
  currentKey: string | undefined;
  // Only the owner and a manager decide what happens to missing pieces.
  canResolve: boolean;
};

export function PickList(props: TPickListProps) {
  const { items, currentKey, canResolve } = props;
  const resolve = useResolveMissing();
  const done = getDoneCount(items);
  const percent = items.length === 0 ? 0 : Math.round((done / items.length) * 100);

  const handleResolve = (item: TPickItem, action: "REDUCE_ORDER" | "REALLOCATE") => {
    const missingLines = item.lines.filter((line) => (line.quantityMissing ?? 0) > 0);
    Promise.all(missingLines.map((line) => resolve.mutateAsync({ lineId: line.id, action })))
      .then(() => toast.success("Missing pieces resolved"))
      .catch((error: Error) => toast.error(error.message));
  };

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
            key={item.key}
            aria-current={item.key === currentKey ? "step" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md border px-3 py-2 text-body-sm",
              item.key === currentKey ? "border-ink bg-surface-soft" : "border-hairline",
              item.status !== "todo" && "text-muted",
            )}
          >
            <StatusMark status={item.status} position={index + 1} />
            <span className="w-16 shrink-0 text-title-sm tabular-nums">{item.shelfCode}</span>
            <span className="min-w-0 flex-1 truncate">
              {item.product.name} × {formatCount(item.quantity)}
            </span>
            <span className="hidden shrink-0 sm:inline">
              {item.lines.map((line) => line.salesOrder.soNumber).join(", ")}
            </span>
            {item.status === "missing" && canResolve && (
              <span className="flex shrink-0 gap-2">
                {resolveActions.map((action) => (
                  <Button
                    key={action.value}
                    variant="secondary"
                    size="sm"
                    disabled={resolve.isPending}
                    onClick={() => handleResolve(item, action.value)}
                  >
                    {action.label}
                  </Button>
                ))}
              </span>
            )}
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

const resolveActions = [
  { value: "REDUCE_ORDER", label: "Reduce order" },
  { value: "REALLOCATE", label: "Another shelf" },
] as const;
