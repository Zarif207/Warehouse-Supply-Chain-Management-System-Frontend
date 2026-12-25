import { Panel } from "@/components/Panel";
import type { TPickStop } from "../picking-progress";
import { ProductTile } from "./ProductTile";

type TStopListProps = { title: string; stops: TPickStop[]; onChoose: (stop: TPickStop) => void };

// The lines still to come. A press takes one of them first.
export function StopList(props: TStopListProps) {
  const { title, stops, onChoose } = props;
  if (stops.length === 0) return null;

  return (
    <Panel className="flex flex-col gap-1 p-3">
      <h2 className="px-2 pt-1 text-title-sm font-semibold">{title}</h2>
      <ul className="flex flex-col">
        {stops.map((stop) => (
          <li key={stop.key}>
            <button
              type="button"
              onClick={() => onChoose(stop)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-sm p-2 text-left hover:bg-surface-soft"
            >
              <ProductTile name={stop.product.name} className="size-12" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-body-sm font-semibold">{stop.product.name}</span>
                <span className="text-caption-sm text-muted">{stop.shelf.code}</span>
              </span>
              <span className="text-title-md font-semibold tabular-nums">{stop.remaining}</span>
            </button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
