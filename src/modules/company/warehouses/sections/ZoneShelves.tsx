import { Plus } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { Link } from "@/components/navigation/Link";
import { Panel } from "@/components/Panel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import { shelfCellStyles, shelfStateShortLabels } from "../shelf-state";
import { type TRack, type TShelfState, type TWarehouseMap, type TZone } from "../warehouses.types";

const legend: TShelfState[] = ["IN_USE", "EXPIRING", "BLOCKED", "EMPTY"];

type TZoneShelvesProps = { map: TWarehouseMap; base: string };

export function ZoneShelves(props: TZoneShelvesProps) {
  const { map, base } = props;

  if (map.zones.length === 0) {
    return (
      <Panel>
        <EmptyState
          art="/website/warehouses.svg"
          title="Add your first zone"
          description="This warehouse has only RCV and Q-01 so far."
          action={
            <Button asChild>
              <Link href={`${base}/warehouses/${map.warehouse.id}/map?mode=edit`}>
                <Plus aria-hidden="true" />
                Add your first zone
              </Link>
            </Button>
          }
        />
      </Panel>
    );
  }

  return (
    <>
      <Panel className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <h2 className="text-title-md">Pieces on each shelf, from the floor up</h2>
        <ul aria-label="Legend" className="flex flex-wrap gap-x-5 gap-y-2">
          {legend.map((state) => (
            <li key={state} className="flex items-center gap-2 text-body-sm text-muted">
              <span className={cn("size-3.5 rounded-xs border", shelfCellStyles[state])} />
              {shelfStateShortLabels[state]}
            </li>
          ))}
        </ul>
      </Panel>
      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {map.zones.map((zone) => (
          <ZonePanel key={zone.id} zone={zone} />
        ))}
      </div>
    </>
  );
}

function ZonePanel(props: { zone: TZone }) {
  const { zone } = props;
  const shelves = zone.racks.flatMap((rack) => rack.shelves);
  const inUse = shelves.filter((shelf) => shelf.state !== "EMPTY").length;
  const racks = zone.racks.toSorted((a, b) => a.code.localeCompare(b.code));

  return (
    <Panel className="flex flex-col gap-4 p-5">
      <p className="flex items-baseline justify-between gap-3">
        <span className="text-title-md break-words">{zone.name}</span>
        <span className="shrink-0 text-body-sm text-muted">
          {formatCount(inUse)} of {formatCount(shelves.length)} in use
        </span>
      </p>
      {racks.length === 0 ? (
        <p className="text-body-sm text-muted">No rack in this zone yet.</p>
      ) : (
        <div className="overflow-x-auto pb-1">
          <div className="grid auto-cols-fr grid-flow-col gap-2">
            {racks.map((rack) => (
              <RackColumn key={rack.id} rack={rack} />
            ))}
          </div>
        </div>
      )}
    </Panel>
  );
}

// The highest shelf on top, as it stands in the room.
function RackColumn(props: { rack: TRack }) {
  const { rack } = props;
  const shelves = rack.shelves.toSorted((a, b) => b.code.localeCompare(a.code));

  return (
    <div className="flex min-w-16 flex-col justify-end gap-1.5">
      <span className="text-center text-caption-sm font-semibold">{rack.code}</span>
      <ul aria-label={`Rack ${rack.code}`} className="flex flex-col gap-1.5">
        {shelves.map((shelf) => (
          <li
            key={shelf.id}
            title={`${shelf.code}: ${shelfStateShortLabels[shelf.state]}`}
            className={cn(
              "flex h-12 items-center justify-center rounded-sm border text-caption font-semibold tabular-nums",
              shelfCellStyles[shelf.state],
            )}
          >
            <span className="sr-only">
              {shelf.code}, {shelfStateShortLabels[shelf.state]},{" "}
            </span>
            {shelf.state === "EMPTY" ? "Empty" : formatCount(shelf.pieces)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ZoneShelvesSkeleton() {
  return (
    <div
      className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3"
      aria-busy="true"
      aria-label="Loading the shelves"
    >
      {[0, 1, 2].map((key) => (
        <Panel key={key} className="flex flex-col gap-4 p-5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-48 w-full" />
        </Panel>
      ))}
    </div>
  );
}
