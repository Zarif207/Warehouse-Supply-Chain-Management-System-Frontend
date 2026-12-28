import { Check } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TPackingLine } from "../picking.types";

// More squares than this say nothing a number does not say.
const MOST_SQUARES = 60;

type TPackSquaresProps = { lines: TPackingLine[]; counted: Record<string, number> };

// One square per piece; a tick when it is in the box.
export function PackSquares(props: TPackSquaresProps) {
  const { lines, counted } = props;

  return (
    <ul className="flex flex-col gap-4">
      {lines.map((line) => {
        const done = counted[line.salesOrderItemId] ?? 0;
        const tone = toneOf(line.product.name);
        const kind = packKindOf(line.product.name);
        return (
          <li key={line.salesOrderItemId} className="flex flex-col gap-2">
            <p className="flex justify-between gap-3 text-body-sm">
              <span className="min-w-0 truncate font-semibold">{line.product.name}</span>
              <span className="shrink-0 text-muted tabular-nums">
                {done} of {line.quantity}
              </span>
            </p>
            <div
              aria-hidden="true"
              className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-6 xl:grid-cols-8"
            >
              {Array.from({ length: Math.min(line.quantity, MOST_SQUARES) }, (_, index) => (
                <span
                  key={index}
                  className={cn(
                    "relative flex h-16 items-center justify-center rounded-md transition-opacity",
                    tone.ground,
                  )}
                >
                  <PackArt
                    kind={kind}
                    className={cn("size-3/5", tone.art, index >= done && "opacity-40")}
                  />
                  <ShowIf condition={index < done}>
                    <span className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-success text-canvas">
                      <Check className="size-3.5" />
                    </span>
                  </ShowIf>
                </span>
              ))}
            </div>
            <ShowIf condition={line.quantity > MOST_SQUARES}>
              <p className="text-caption-sm text-muted">
                and {line.quantity - MOST_SQUARES} more pieces
              </p>
            </ShowIf>
          </li>
        );
      })}
    </ul>
  );
}
