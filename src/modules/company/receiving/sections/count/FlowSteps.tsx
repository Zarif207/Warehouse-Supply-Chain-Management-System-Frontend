import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const steps = ["Count", "Check", "Saved"];

// Where the person is: 1 count, 2 check, 3 saved.
export function FlowSteps(props: { current: 1 | 2 | 3 }) {
  const { current } = props;
  return (
    <ol className="flex items-center gap-2 text-caption font-semibold">
      {steps.map((label, index) => {
        const number = index + 1;
        const isDone = number < current || current === 3;
        return (
          <li
            key={label}
            aria-current={number === current ? "step" : undefined}
            className="flex items-center gap-2 not-first:flex-1 not-first:before:h-px not-first:before:flex-1 not-first:before:bg-hairline"
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-strong text-caption-sm",
                number === current && "bg-ink text-canvas",
                isDone && "bg-success text-canvas",
              )}
            >
              {isDone ? <Check className="size-4" aria-hidden="true" /> : number}
            </span>
            <span className={number === current ? undefined : "text-muted"}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
