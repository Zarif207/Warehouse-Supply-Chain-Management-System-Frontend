import { Check } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";

export type TTimeLineStep = {
  // Needed when two steps can carry the same title.
  id?: string;
  title: string;
  description?: string;
  state: "done" | "current" | "open";
};

type TTimeLineProps = { steps: TTimeLineStep[]; label: string };

const dots = {
  done: "border-primary-soft bg-primary-soft text-primary-text",
  current: "border-primary bg-canvas ring-4 ring-primary-ring",
  open: "border-border-strong bg-canvas",
};

// What happened, or what comes next, from top to bottom (UI-19).
export function TimeLine(props: TTimeLineProps) {
  const { steps, label } = props;
  return (
    <ol aria-label={label} className="flex flex-col">
      {steps.map((step) => (
        <li
          key={step.id ?? step.title}
          aria-current={step.state === "current" ? "step" : undefined}
          className="group flex gap-4"
        >
          <span className="flex flex-col items-center">
            <span
              className={cn(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
                dots[step.state],
              )}
            >
              <ShowIf condition={step.state === "done"}>
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </ShowIf>
            </span>
            <span className="w-0.5 flex-1 bg-hairline-soft group-last:hidden" />
          </span>
          <span className="flex flex-col pb-5 group-last:pb-0">
            <span
              className={cn("text-title-sm font-semibold", step.state === "open" && "text-muted")}
            >
              {step.title}
            </span>
            {step.description ? (
              <span className="text-body-sm text-muted">{step.description}</span>
            ) : null}
          </span>
        </li>
      ))}
    </ol>
  );
}
