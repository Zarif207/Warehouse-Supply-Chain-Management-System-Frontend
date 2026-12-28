import { Check } from "lucide-react";
import { Panel } from "@/components/Panel";
import { cn } from "@/lib/cn";
import type { TPickStop } from "../picking-progress";

type TStopListProps = {
  title: string;
  stops: TPickStop[];
  currentKey: string;
  onChoose: (stop: TPickStop) => void;
};

export function StopList(props: TStopListProps) {
  const { title, stops, currentKey, onChoose } = props;
  return (
    <Panel className="flex flex-1 flex-col gap-3 p-5">
      <h2 className="text-title-md">{title}</h2>
      <ol className="flex flex-col gap-2">
        {stops.map((stop, index) => (
          <li key={stop.key}>
            <button
              type="button"
              disabled={stop.remaining === 0}
              aria-current={stop.key === currentKey ? "step" : undefined}
              onClick={() => onChoose(stop)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md p-3 text-left",
                stop.key === currentKey ? "bg-primary-soft" : "bg-surface-soft",
                stop.remaining > 0 && "cursor-pointer",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-body-sm font-semibold",
                  stop.key === currentKey ? "bg-primary text-on-primary" : "bg-canvas",
                )}
              >
                {stop.remaining === 0 ? <Check className="size-4 text-success" /> : index + 1}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-semibold">Shelf {stop.shelf.code}</span>
                <span className="text-caption-sm text-muted">{stop.product.name}</span>
              </span>
              <strong className="text-title-md">{stop.remaining || stop.quantity}</strong>
            </button>
          </li>
        ))}
        <li
          className={cn(
            "flex items-center gap-3 rounded-md p-3",
            currentKey ? "bg-surface-soft" : "bg-primary-soft",
          )}
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-canvas">
            {stops.length + 1}
          </span>
          <span className="font-semibold">Pack the order</span>
        </li>
      </ol>
      <p className="mt-auto text-caption-sm text-muted">
        {currentKey ? "Press another shelf to take it first." : "All shelves are done."}
      </p>
    </Panel>
  );
}
