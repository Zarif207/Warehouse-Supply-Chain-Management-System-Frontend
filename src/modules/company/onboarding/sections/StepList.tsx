import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { onboardingSteps } from "../onboarding-form";
import type { TStepId, TStepResult } from "../onboarding.types";

type TStepListProps = {
  currentIndex: number;
  results: Partial<Record<TStepId, TStepResult>>;
  summaries: Partial<Record<TStepId, string>>;
};

export function StepList(props: TStepListProps) {
  const { currentIndex, results, summaries } = props;

  return (
    <ol className="flex flex-col gap-4" aria-label="First steps">
      {onboardingSteps.map((step, index) => {
        const result = results[step.id];
        const isCurrent = index === currentIndex;
        const isDone = result === "saved" && !isCurrent;
        return (
          <li
            key={step.id}
            aria-current={isCurrent ? "step" : undefined}
            className="flex items-start gap-3"
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-caption",
                isCurrent && "bg-primary text-on-primary",
                isDone && "bg-ink text-canvas",
                !isCurrent && !isDone && "border border-hairline bg-canvas text-muted",
              )}
            >
              {isDone ? <Check className="size-4" aria-label="Done" /> : index + 1}
            </span>
            <span className="flex min-w-0 flex-col">
              <span className={cn("text-title-sm", !isCurrent && !isDone && "text-muted")}>
                {step.title}
              </span>
              <span className="text-caption-sm break-words text-muted">
                {isDone
                  ? summaries[step.id]
                  : result === "skipped" && !isCurrent
                    ? "Skipped for now"
                    : step.hint}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
