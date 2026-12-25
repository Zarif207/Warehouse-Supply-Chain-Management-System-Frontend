import { PackArt } from "@/components/art/PackArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";

type TProductMarkProps = { name: string; className?: string; artClassName?: string };

// The drawn pack that stands for a product; its name stands beside it.
export function ProductMark(props: TProductMarkProps) {
  const { name, className, artClassName } = props;
  const tone = toneOf(name);
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-sm",
        tone.ground,
        className,
      )}
    >
      <PackArt kind={packKindOf(name)} className={cn("size-8", tone.art, artClassName)} />
    </span>
  );
}
