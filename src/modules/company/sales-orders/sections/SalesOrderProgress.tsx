import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { salesOrderProgressSteps, salesOrderStatusLabels } from "../sales-order-status";
import type { TSalesOrderStatus } from "../sales-orders.types";

type TSalesOrderProgressProps = {
  status: TSalesOrderStatus;
};

export function SalesOrderProgress(props: TSalesOrderProgressProps) {
  const { status } = props;
  const reached = getReachedIndex(status);

  return (
    <ol
      aria-label="Order progress"
      className="grid gap-3 rounded-md border border-hairline bg-canvas p-4 sm:grid-cols-3 xl:grid-cols-6"
    >
      {salesOrderProgressSteps.map((step, index) => {
        const isDone = index < reached;
        const isCurrent = index === reached;
        return (
          <li
            key={step}
            aria-current={isCurrent ? "step" : undefined}
            className="flex items-center gap-3 sm:flex-col sm:items-start"
          >
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full border text-badge",
                isDone && "border-ink bg-ink text-canvas",
                isCurrent && "border-primary bg-primary text-on-primary",
                !isDone && !isCurrent && "border-hairline text-muted",
              )}
              aria-hidden="true"
            >
              {isDone ? <Check className="size-4" /> : index + 1}
            </span>
            <span className={cn("text-body-sm", isCurrent ? "text-ink" : "text-muted")}>
              {salesOrderStatusLabels[step]}
              <span className="sr-only">
                {isDone ? " (done)" : isCurrent ? " (current)" : " (not yet)"}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

// Statuses off the happy path map to the step where the order stopped.
function getReachedIndex(status: TSalesOrderStatus) {
  if (status === "partly_delivered") return 5;
  if (status === "delivery_failed" || status === "returned") return 4;
  if (status === "cancelled") return 0;
  const index = salesOrderProgressSteps.indexOf(status);
  return index === -1 ? 0 : index;
}
