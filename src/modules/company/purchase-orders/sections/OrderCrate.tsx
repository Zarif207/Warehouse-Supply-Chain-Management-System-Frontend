import { X } from "lucide-react";
import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

type TOrderCrateProps = {
  // The products in the crate; they share its places.
  names: string[];
  pieces: number;
  // Keeps the last place for a crossed out pack.
  hasBroken?: boolean;
};

// The white panel of packs beside the truck: ten places at most.
export function OrderCrate(props: TOrderCrateProps) {
  const { names, pieces, hasBroken } = props;
  const packs = names.length > 0 ? Math.min(pieces, hasBroken ? 9 : 10) : 0;
  const places = packs + (hasBroken ? 1 : 0);
  if (places === 0) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "mb-1 grid shrink-0 gap-1.5 rounded-sm bg-canvas p-2 max-sm:hidden lg:max-xl:hidden",
        places > 6 ? "grid-cols-5" : "grid-cols-3",
      )}
    >
      {Array.from({ length: packs }, (_, place) => {
        const name = names[Math.floor((place * names.length) / packs)] ?? "";
        return (
          <PackArt key={place} kind={packKindOf(name)} className={cn("size-6", toneOf(name).art)} />
        );
      })}
      {hasBroken ? (
        <span className="flex size-6 items-center justify-center rounded-xs bg-error-strong text-on-primary">
          <X className="size-4" />
        </span>
      ) : null}
    </div>
  );
}
