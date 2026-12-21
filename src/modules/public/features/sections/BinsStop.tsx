import { cn } from "@/lib/cn";
import { TourStop } from "./TourStop";

const colours = ["bg-hairline-soft", "bg-site-tint", "bg-site", "bg-site-strong", "bg-site-amber"];
// The same fixed pattern as the design: 64 shelves, one of them selected.
const bins = Array.from({ length: 64 }, (_, index) => {
  if (index === 27) return "bg-ink";
  const pick = (index * 7 + (index % 5) * 3) % 5;
  return colours[pick === 4 && index % 3 ? 2 : pick];
});

export function BinsStop() {
  return (
    <TourStop
      id="bins"
      kicker="Stop 2 · Shelves"
      title={
        <>
          Every product gets <span className="site-mark">an address.</span>
        </>
      }
      text="Zones, racks and shelves, each with a code. Staff scan the shelf when they put stock away, and the map shows which shelves are empty, in use or expiring soon."
      points={[
        "A colour map of every shelf",
        "Scan the shelf to put stock away",
        "A quarantine area that can never be sold from",
      ]}
      scene={{
        name: "racks",
        label: "A forklift putting cartons on warehouse racks",
        caption: "Shelf B-07-1 · putting away",
      }}
      reverse
      tinted
    >
      <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-canvas p-6">
        <p className="font-semibold">Zone A → Rack 3 → Shelf 12</p>
        <div aria-hidden="true" className="grid grid-cols-8 gap-1.5">
          {bins.map((colour, index) => (
            <span key={index} className={cn("aspect-square rounded-xs", colour)} />
          ))}
        </div>
        <p className="text-caption-sm text-muted">
          Each square is a shelf. Grey is empty, red is in use, orange is expiring soon, dark is
          selected.
        </p>
      </div>
    </TourStop>
  );
}
