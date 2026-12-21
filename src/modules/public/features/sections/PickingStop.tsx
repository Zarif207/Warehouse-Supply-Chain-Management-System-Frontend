import { cn } from "@/lib/cn";
import { TourStop } from "./TourStop";

const batches = ["Exp 12 Jan", "Exp 08 Feb", "Exp 15 Mar", "Exp 30 Apr"];

export function PickingStop() {
  return (
    <TourStop
      id="pick"
      kicker="Stop 4 · Picking"
      title={
        <>
          First to expire, first <span className="site-mark">to ship.</span>
        </>
      }
      text="Pick lists go in shelf order and always send the batch that expires first. Staff scan the shelf and the product, so a wrong batch is caught on the spot."
      points={[
        "Report a missing item from the pick list",
        "Print the invoice when packed",
        "6-digit delivery code and a tracking link for the shop",
      ]}
      scene={{
        name: "pack",
        label: "Cartons riding a conveyor from the pack station",
        caption: "Pack station → conveyor → Dock 2",
      }}
      reverse
      tinted
    >
      <ol className="flex flex-col gap-3">
        {batches.map((batch, index) => (
          <li
            key={batch}
            className={cn(
              "flex justify-between rounded-md border p-4 font-semibold",
              index ? "border-hairline bg-canvas" : "border-site bg-site text-canvas",
            )}
          >
            {batch}
            {!index && <span>Ships first</span>}
          </li>
        ))}
      </ol>
    </TourStop>
  );
}
