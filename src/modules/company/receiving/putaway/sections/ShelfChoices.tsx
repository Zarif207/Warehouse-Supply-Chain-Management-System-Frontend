import { Box } from "lucide-react";
import { useState } from "react";
import { TextField } from "@/components/form/FormField";
import { ShowIf } from "@/components/reusable-components/guard/ShowIf";
import { Drawer, useDrawerSelector } from "@/components/reusable-components/overlays/drawer/Drawer";
import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/formatNumber";
import type { TShelfPlace } from "../putaway-calc";

type TShelfChoicesProps = {
  places: TShelfPlace[];
  targetId: string;
  onChoose: (shelfId: string) => void;
};

// The "Another shelf" page of the put away panel.
export function ShelfChoices(props: TShelfChoicesProps) {
  const { places, targetId, onChoose } = props;
  const drawer = useDrawerSelector();
  const [search, setSearch] = useState("");
  const wanted = search.trim().toLowerCase();
  const shown = places.filter((place) => place.code.toLowerCase().includes(wanted));

  return (
    <Drawer.Body>
      <TextField
        placeholder="A-04"
        label="Shelf code"
        value={search}
        autoComplete="off"
        onChange={setSearch}
      />
      <ul className="flex flex-col gap-2">
        {shown.map((place) => (
          <li key={place.id}>
            <button
              type="button"
              aria-pressed={place.id === targetId}
              onClick={() => {
                onChoose(place.id);
                drawer.goBack();
              }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-md border border-hairline-soft px-4 py-3 text-left",
                place.id === targetId ? "bg-primary-soft" : "bg-canvas hover:bg-surface-soft",
              )}
            >
              <Box className="size-5 shrink-0 text-muted" aria-hidden="true" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-title-sm">{place.code}</span>
                <span className="text-body-sm text-muted">{place.zoneName}</span>
              </span>
              <span className="text-body-sm text-muted tabular-nums">
                {place.pieces > 0 ? `${formatCount(place.pieces)} pieces` : "Empty"}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ShowIf condition={shown.length === 0}>
        <p className="text-body-sm text-muted">No shelf has that code.</p>
      </ShowIf>
    </Drawer.Body>
  );
}
