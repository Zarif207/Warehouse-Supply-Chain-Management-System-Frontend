import { Package } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TShelfPlace } from "../putaway-calc";

type TRackDrawingProps = { place: TShelfPlace; productName: string; className?: string };

// The rack seen from the front, top shelf first, with the shelf to go to marked.
export function RackDrawing(props: TRackDrawingProps) {
  const { place, productName, className } = props;
  const tone = toneOf(productName);
  const kind = packKindOf(productName);

  return (
    <ul
      aria-label={`Rack ${place.rackCode}`}
      className={cn("overflow-hidden rounded-md border-4 border-ink", className)}
    >
      {place.rack.toReversed().map((shelf) => {
        const isTarget = shelf.id === place.id;
        return (
          <li
            key={shelf.id}
            aria-current={isTarget ? "location" : undefined}
            className={cn(
              "flex h-16 items-center gap-3 border-b-4 border-ink px-3 last:border-b-0",
              isTarget ? "bg-primary-soft" : "bg-surface-soft",
            )}
          >
            <span
              className={cn(
                "rounded-xs border border-hairline bg-canvas px-2 py-1 text-caption-sm font-semibold",
                isTarget && "border-primary bg-primary text-on-primary",
              )}
            >
              {shelf.code}
            </span>
            <span className="flex flex-1 justify-center gap-2" aria-hidden="true">
              {isTarget
                ? [0, 1, 2].map((pack) => (
                    <PackArt key={pack} kind={kind} className={cn("size-8", tone.art)} />
                  ))
                : Array.from({ length: getBoxes(shelf.pieces) }, (_, box) => (
                    <Package key={box} className="size-6 text-muted-soft" />
                  ))}
            </span>
            <span className="text-caption-sm text-muted tabular-nums">
              {shelf.pieces > 0 ? formatCount(shelf.pieces) : "Empty"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

// How full a shelf looks: one to three boxes.
function getBoxes(pieces: number) {
  if (pieces === 0) return 0;
  if (pieces > 500) return 3;
  return pieces > 100 ? 2 : 1;
}
