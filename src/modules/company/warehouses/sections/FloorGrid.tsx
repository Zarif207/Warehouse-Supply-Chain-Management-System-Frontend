import { Plus } from "lucide-react";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { cn } from "@/lib/cn";
import type { TFloorRack, TFloorZone } from "../floor-draft";

type TFloorGridProps = {
  zones: TFloorZone[];
  racks: TFloorRack[];
  selectedRef: string | null;
  // Staff see the floor without free places.
  isReadOnly: boolean;
  onSelect: (ref: string) => void;
  onPlace: (gridX: number, gridY: number) => void;
};

const MIN_COLUMNS = 4;
const MIN_ROWS = 3;

export function FloorGrid(props: TFloorGridProps) {
  const { zones, racks, selectedRef, isReadOnly, onSelect, onPlace } = props;
  const spare = isReadOnly ? 1 : 2;
  const columns = Math.max(MIN_COLUMNS, ...racks.map((rack) => rack.gridX + spare));
  const rows = Math.max(isReadOnly ? 1 : MIN_ROWS, ...racks.map((rack) => rack.gridY + spare));
  const zoneNames = new Map(zones.map((zone) => [zone.ref, zone.name]));
  const byCell = new Map(racks.map((rack) => [`${rack.gridX}:${rack.gridY}`, rack]));
  // A zone's name stands over its first rack.
  const titled = new Set<string>();
  const titledRows = new Set<number>();
  const named = new Set<string>();
  for (const rack of racks.toSorted((a, b) => a.gridY - b.gridY || a.gridX - b.gridX)) {
    if (named.has(rack.zoneRef)) continue;
    named.add(rack.zoneRef);
    titled.add(rack.ref);
    titledRows.add(rack.gridY);
  }
  const startCell = racks.length === 0 ? "0:0" : null;

  return (
    <div className="overflow-auto pb-2">
      <div className="flex w-max min-w-full flex-col gap-3">
        {Array.from({ length: rows }, (_, gridY) => (
          <div key={gridY} className="flex gap-3">
            {Array.from({ length: columns }, (_, gridX) => {
              const key = `${gridX}:${gridY}`;
              const rack = byCell.get(key);
              return (
                <div key={key} className="flex w-24 shrink-0 flex-col gap-1.5">
                  <ShowIf condition={titledRows.has(gridY)}>
                    <span className="flex h-10 items-end">
                      <span className="line-clamp-2 text-caption font-semibold">
                        {rack && titled.has(rack.ref) ? zoneNames.get(rack.zoneRef) : ""}
                      </span>
                    </span>
                  </ShowIf>
                  {rack ? (
                    <RackBlock
                      rack={rack}
                      zoneName={zoneNames.get(rack.zoneRef) ?? ""}
                      isSelected={rack.ref === selectedRef}
                      isReadOnly={isReadOnly}
                      onSelect={onSelect}
                    />
                  ) : isReadOnly ? (
                    <span className="h-44" />
                  ) : (
                    <button
                      type="button"
                      aria-label={`Put a rack in column ${gridX + 1}, row ${gridY + 1}`}
                      onClick={() => onPlace(gridX, gridY)}
                      className={cn(
                        "flex h-44 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-hairline text-muted-soft hover:border-primary hover:text-ink",
                        key === startCell && "border-primary bg-primary-soft text-primary-text",
                      )}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                      {key === startCell ? (
                        <span className="text-caption-sm font-semibold">Start here</span>
                      ) : null}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

type TRackBlockProps = {
  rack: TFloorRack;
  zoneName: string;
  isSelected: boolean;
  isReadOnly: boolean;
  onSelect: (ref: string) => void;
};

function RackBlock(props: TRackBlockProps) {
  const { rack, zoneName, isSelected, isReadOnly, onSelect } = props;
  const lines = Math.min(rack.shelves, 6);

  return (
    <button
      type="button"
      disabled={isReadOnly}
      aria-pressed={isReadOnly ? undefined : isSelected}
      aria-label={`Rack ${rack.code}, ${zoneName}, ${rack.shelves} shelves${rack.isNew ? ", new" : ""}`}
      onClick={() => onSelect(rack.ref)}
      className={cn(
        "flex h-44 w-full flex-col items-center justify-center gap-1 rounded-sm border p-2",
        rack.isNew
          ? "border-primary bg-primary-soft text-primary-text"
          : "border-hairline bg-canvas text-ink",
        isSelected && !rack.isNew && "ring-1 ring-primary ring-offset-2",
        isSelected && rack.isNew && "ring-1 ring-primary-ring ring-offset-2",
        isReadOnly ? "cursor-default" : "cursor-pointer",
      )}
    >
      <span className="max-w-full truncate text-title-sm font-semibold">{rack.code}</span>
      <span className={cn("text-caption-sm", !rack.isNew && "text-muted")}>
        {rack.isNew ? `New, ${rack.shelves}` : `${rack.shelves} shelves`}
      </span>
      <span className="mt-2 flex w-full flex-col items-center gap-1" aria-hidden="true">
        {Array.from({ length: lines }, (_, index) => (
          <span
            key={index}
            className="h-3 w-12 rounded-sm bg-surface-strong border-b border-hairline"
          />
        ))}
      </span>
    </button>
  );
}
