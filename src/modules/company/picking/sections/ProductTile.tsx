import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

// The drawn pack of a product in its own colour.
export function ProductTile(props: { name: string; className?: string }) {
  const { name, className } = props;
  const tone = toneOf(name);
  return (
    <span
      className={cn(
        "flex size-16 shrink-0 items-center justify-center rounded-md",
        tone.ground,
        className,
      )}
    >
      <PackArt kind={packKindOf(name)} className={cn("size-3/4", tone.art)} />
    </span>
  );
}
