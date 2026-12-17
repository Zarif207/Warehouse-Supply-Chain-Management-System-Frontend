import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { purchaseOrderProgressSteps, purchaseOrderStatusLabels } from "../purchase-order-status";
import type { TPurchaseOrderStatus } from "../purchase-orders.types";

type TOrderProgressProps = {
  status: TPurchaseOrderStatus;
};

export function OrderProgress(props: TOrderProgressProps) {
  const { status } = props;
  const reached = getReachedIndex(status);

  return (
    <ol
      aria-label="Order progress"
      className="grid gap-3 rounded-md border border-hairline bg-canvas p-4 sm:grid-cols-5"
    >
      {purchaseOrderProgressSteps.map((step, index) => {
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
              {purchaseOrderStatusLabels[step]}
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

// Statuses outside the happy path map to the step where the order stopped. "Waiting for approval"
// sits between draft and approved, so draft stays the current step.
function getReachedIndex(status: TPurchaseOrderStatus) {
  if (status === "waiting_for_approval") return 0;
  if (status === "declined" || status === "cancelled") return 1;
  if (status === "closed") return 3;
  const index = purchaseOrderProgressSteps.indexOf(status);
  return index === -1 ? 0 : index;
}
