import { Check, PackageCheck, Send, Truck, X } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import type { TPortalOrder } from "../../portal.types";
import { activeStepIndex, getOrderSteps, type TStepState } from "../order-steps";

const dots: Record<TStepState, string> = {
  done: "bg-ink text-canvas",
  current: "bg-primary",
  failed: "bg-error text-canvas",
  todo: "border-2 border-hairline bg-canvas",
};

const bars: Record<TStepState, string> = {
  done: "bg-ink",
  current: "bg-primary",
  failed: "bg-error",
  todo: "bg-surface-strong",
};

// Sent to you, your answer, the way, the arrival (18.3).
const icons = [Send, Check, Truck, PackageCheck];

// Four dots with a line from a tablet up; one sentence and a bar on a phone.
export function OrderSteps(props: { order: TPortalOrder; className?: string }) {
  const { order, className } = props;
  const steps = getOrderSteps(order);
  const active = activeStepIndex(steps);
  const ActiveIcon = icons[active];
  // The steps after a "no" or a cancel never happen, so they carry no name.
  const failedAt = steps.findIndex((step) => step.state === "failed");

  return (
    <div className={className}>
      <ol className="grid grid-cols-4 max-sm:hidden">
        {steps.map((step, index) => (
          <li
            key={index}
            aria-current={index === active ? "step" : undefined}
            className="relative flex flex-col items-center gap-2"
          >
            <ShowIf condition={index > 0}>
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-3.5 right-1/2 h-0.5 w-full",
                  step.state === "todo" ? "bg-hairline" : "bg-ink",
                )}
              />
            </ShowIf>
            <span
              aria-hidden="true"
              className={cn(
                "relative z-10 flex size-7.5 items-center justify-center rounded-full",
                dots[step.state],
              )}
            >
              <ShowIf condition={step.state === "done"}>
                <Check className="size-4" />
              </ShowIf>
              <ShowIf condition={step.state === "failed"}>
                <X className="size-4" />
              </ShowIf>
            </span>
            <span
              className={cn(
                "text-center text-body-sm",
                index === active && "font-semibold",
                step.state === "todo" && "text-muted",
                failedAt >= 0 && index > failedAt && "invisible",
              )}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ol>
      <div className="flex flex-col gap-2 sm:hidden">
        <p className="flex items-center gap-2 text-title-sm font-semibold">
          <ActiveIcon className="size-4 shrink-0" aria-hidden="true" />
          Step {active + 1} of 4, {steps[active].label}
        </p>
        <div aria-hidden="true" className="grid grid-cols-4 gap-1">
          {steps.map((step, index) => (
            <span key={index} className={cn("h-1.5 rounded-full", bars[step.state])} />
          ))}
        </div>
      </div>
    </div>
  );
}
