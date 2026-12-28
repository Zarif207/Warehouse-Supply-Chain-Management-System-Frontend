import { ShopArt } from "@/components/art/ShopArt";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/money";
import { toneOf } from "@/lib/packArt";
import { stopKindTones, stopLabel, type TStop } from "../dispatch-stops";

type TStopRowsProps = {
  stops: TStop[];
  numbers: Map<string, number>;
  selectedKey: string | null;
  onSelect: (key: string) => void;
};

export function StopRows(props: TStopRowsProps) {
  const { stops, numbers, selectedKey, onSelect } = props;

  return (
    <ul className="divide-y divide-hairline-soft">
      {stops.map((stop) => (
        <li key={stop.key}>
          <button
            type="button"
            aria-pressed={stop.key === selectedKey}
            onClick={() => onSelect(stop.key)}
            className={cn(
              "flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left hover:bg-surface-soft",
              stop.key === selectedKey && "bg-primary-soft",
            )}
          >
            <StopNumber stop={stop} number={numbers.get(stop.key) ?? 0} />
            <ShopArt awning={toneOf(stop.shopName).art} className="w-16 max-sm:hidden" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-title-sm font-semibold">{stop.shopName}</span>
              <span className="truncate text-body-sm text-muted">
                {stop.area ?? "No area"},{" "}
                {stop.delivery?.assignedTo && stop.kind !== "waiting"
                  ? stop.delivery.assignedTo.name
                  : stopLabel(stop).toLowerCase()}
              </span>
            </span>
            <span className="shrink-0 text-body-sm font-semibold tabular-nums">
              {formatMoney(stop.totalAmount)}
              <span className="block text-caption-sm font-normal text-muted">
                {stopLabel(stop)}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function StopNumber(props: { stop: TStop; number: number }) {
  const { stop, number } = props;
  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full text-caption font-semibold text-canvas tabular-nums",
        stopKindTones[stop.kind],
      )}
    >
      <span className="sr-only">{stopLabel(stop)} </span>
      {number}
    </span>
  );
}
