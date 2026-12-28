import { Check, X } from "lucide-react";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import type { TPurchaseOrderDetail } from "../purchase-orders.types";

type TStep = { label: string; state: "done" | "current" | "open" | "stopped" };

// Ordered, Approved, Accepted, Received, Closed. A declined or cancelled order stops early.
export function stepsOf(order: TPurchaseOrderDetail): TStep[] {
  const { status } = order;
  if (status === "DECLINED" || status === "CANCELLED") {
    const done: TStep[] = [{ label: "Ordered", state: "done" }];
    if (order.approvedAt) done.push({ label: "Approved", state: "done" });
    return [...done, { label: status === "DECLINED" ? "Declined" : "Cancelled", state: "stopped" }];
  }
  const short = order.items.some((item) => item.quantityOutstanding > 0);
  const receipt =
    status === "PARTLY_RECEIVED" || (status === "CLOSED" && short) ? "Partly received" : "Received";
  const labels = ["Ordered", "Approved", "Accepted", receipt, "Closed"];
  const done = {
    APPROVED: 2,
    ACCEPTED: 3,
    PARTLY_RECEIVED: 3,
    RECEIVED: 4,
    CLOSED: 5,
    DRAFT: 0,
    WAITING_FOR_APPROVAL: 1,
  }[status];

  return labels.map((label, index) => ({
    label,
    state: index < done ? "done" : index === done && status !== "RECEIVED" ? "current" : "open",
  }));
}

export function OrderSteps(props: { order: TPurchaseOrderDetail }) {
  const { order } = props;
  const steps = stepsOf(order);
  const at = steps.findIndex((step) => step.state !== "done");
  const now = at === -1 ? steps.length - 1 : at;
  // A step still to come is named as what comes next. Part of the goods being here has happened.
  const isNext =
    (steps[now].state === "current" && order.status !== "PARTLY_RECEIVED") ||
    steps[now].state === "open";

  return (
    <Panel className="px-4 py-4 sm:px-8 sm:py-6">
      {/* A phone says where the order is instead of drawing five steps. */}
      <p className="text-title-sm font-semibold md:hidden">
        Step {now + 1} of {steps.length}
        {isNext ? ", next: " : ": "}
        {steps[now].label}
      </p>
      <ol aria-label="Steps of this order" className="hidden items-center gap-3 md:flex">
        {steps.map((step, index) => (
          <li
            key={step.label}
            aria-current={step.state === "current" ? "step" : undefined}
            className="flex min-w-0 items-center gap-3 not-last:flex-1"
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-caption-sm font-semibold",
                step.state === "done" && "bg-primary-soft text-primary-text",
                step.state === "current" && "bg-primary text-on-primary",
                step.state === "stopped" && "bg-error-strong text-canvas",
                step.state === "open" && "border border-border-strong text-muted",
              )}
            >
              {step.state === "done" ? (
                <Check className="size-4" aria-label="Done" />
              ) : step.state === "stopped" ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                index + 1
              )}
            </span>
            <span
              className={cn(
                "text-body-sm whitespace-nowrap",
                step.state === "current" && "font-semibold",
                step.state === "open" && "text-muted",
              )}
            >
              {step.label}
            </span>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={cn(
                  "h-0.5 min-w-4 flex-1 rounded-full",
                  step.state === "done" ? "bg-primary/40" : "bg-hairline",
                )}
              />
            ) : null}
          </li>
        ))}
      </ol>
    </Panel>
  );
}
