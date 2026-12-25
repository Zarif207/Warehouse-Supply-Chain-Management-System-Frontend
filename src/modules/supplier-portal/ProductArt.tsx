import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

// The drawing of a product on its own tint; there are no photos.
export function ProductArt(props: { name: string; className?: string }) {
  const { name, className } = props;
  const tone = toneOf(name);
  return (
    <span
      aria-hidden="true"
      className={cn("flex size-12 shrink-0 rounded-sm", tone.ground, className)}
    >
      <PackArt kind={packKindOf(name)} className={cn("m-auto size-2/3", tone.art)} />
    </span>
  );
}
