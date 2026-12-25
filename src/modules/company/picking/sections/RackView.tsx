import { PackArt, type TPackKind } from "@/components/art/PackArt";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import type { TRack } from "@/modules/company/warehouses/warehouses.types";

type TRackViewProps = {
  rack: TRack;
  // The shelf to take from, what lies on it and how many to take.
  shelfId: string;
  take: number;
  packKind: TPackKind;
  packColor: string;
  isWrong: boolean;
};

// The rack as it looks from the aisle: the highest shelf on top.
export function RackView(props: TRackViewProps) {
  const { rack, shelfId, take, packKind, packColor, isWrong } = props;
  const shelves = [...rack.shelves].sort((a, b) =>
    b.code.localeCompare(a.code, undefined, { numeric: true }),
  );

  return (
    <ul
      aria-label={`Rack ${rack.code} from the front`}
      className={cn(
        "flex flex-col gap-2.5 rounded-t-md border-x-8 border-t-8 pb-2.5 transition-colors",
        isWrong ? "border-error-strong bg-error-strong" : "border-body bg-body",
      )}
    >
      {shelves.map((shelf) => {
        const isHere = shelf.id === shelfId;
        const packs = isHere ? Math.min(take, 5) : Math.min(Math.ceil(shelf.pieces / 150), 5);
        return (
          <li
            key={shelf.id}
            aria-current={isHere ? "location" : undefined}
            className={cn(
              "relative flex h-28 items-end justify-between gap-2 px-3 pb-2 sm:h-32 sm:px-5",
              isHere ? "border-b-8 border-primary bg-primary-soft" : "bg-surface-soft",
            )}
          >
            <span
              className={cn(
                "self-center rounded-xs border px-2.5 py-1.5 text-caption font-semibold whitespace-nowrap",
                isHere ? "border-primary bg-primary text-on-primary" : "border-hairline bg-canvas",
              )}
            >
              {shelf.code}
            </span>
            <span
              aria-hidden="true"
              className="flex min-w-0 flex-1 justify-center gap-1 overflow-hidden sm:gap-3"
            >
              {Array.from({ length: packs }, (_, index) => (
                <PackArt
                  key={index}
                  kind={isHere ? packKind : "box"}
                  className={cn(
                    "size-9 shrink-0 sm:size-14",
                    isHere ? packColor : "text-pack-brown",
                  )}
                />
              ))}
            </span>
            <span className="self-center text-right text-caption whitespace-nowrap tabular-nums">
              <ShowIf condition={isHere}>
                <strong className="font-semibold">Take {take}</strong>
              </ShowIf>
              <ShowIf condition={!isHere}>
                <span className="text-muted">{formatCount(shelf.pieces)}</span>
              </ShowIf>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
