import { cn } from "@/lib/cn";

export type TStep = { title: string; detail: string; isWaiting?: boolean };

// What happened, oldest first. A hollow dot is the step that still waits.
export function History(props: { steps: TStep[] }) {
  return (
    <ol className="flex flex-col">
      {props.steps.map((step) => (
        <li key={step.title} className="group flex gap-4">
          <span className="flex flex-col items-center" aria-hidden="true">
            <span
              className={cn(
                "mt-1 size-4 shrink-0 rounded-full border-2",
                step.isWaiting ? "border-warning" : "border-success bg-success",
              )}
            />
            <span className="w-px flex-1 bg-hairline group-last:hidden" />
          </span>
          <span className="flex flex-col pb-5 group-last:pb-0">
            <span className="text-title-sm">{step.title}</span>
            <span className="text-body-sm text-muted">{step.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
