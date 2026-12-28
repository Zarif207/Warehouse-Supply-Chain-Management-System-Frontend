import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

const SLOTS = 10;

// The white crate beside the truck: ten packs shared evenly among the goods named (18.2, 18.4).
export function PackBox(props: { names: string[]; className?: string }) {
  const { names, className } = props;
  if (names.length === 0) return null;
  const packs = Array.from(
    { length: SLOTS },
    (_, index) => names[Math.floor((index * names.length) / SLOTS)],
  );

  return (
    <div
      aria-hidden="true"
      className={cn("grid shrink-0 grid-cols-5 gap-1.5 rounded-sm bg-canvas p-2", className)}
    >
      {packs.map((name, index) => (
        <PackArt key={index} kind={packKindOf(name)} className={cn("size-7", toneOf(name).art)} />
      ))}
    </div>
  );
}
