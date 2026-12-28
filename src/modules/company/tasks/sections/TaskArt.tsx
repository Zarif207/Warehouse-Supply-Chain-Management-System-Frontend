import { PackArt } from "@/components/art/PackArt";
import { ShopArt } from "@/components/art/ShopArt";
import { TruckMark } from "@/components/art/TruckMark";
import { ClipboardArt } from "../../dashboard/art/NeedArt";
import { cn } from "@/lib/cn";
import { packKindOf, toneOf } from "@/lib/packArt";
import type { TTaskItem } from "../task-groups";

type TTaskArtProps = { item: TTaskItem; className?: string };

// These pictures identify the work instead of using an invented product or shop picture.
export function TaskArt(props: TTaskArtProps) {
  const { item, className } = props;
  const name = item.productName;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-16 shrink-0 items-center justify-center rounded-md bg-primary-soft p-2",
        className,
      )}
    >
      {item.kind === "count" ? <ClipboardArt /> : null}
      {item.kind === "deliver" ? (
        <TruckMark className="w-full" first="fill-primary" second="fill-ink" wheel="stroke-ink" />
      ) : null}
      {item.kind === "pick" && !name ? (
        <ShopArt awning={toneOf(item.title).art} className="w-full" />
      ) : null}
      {item.kind === "receive" && !name ? (
        <TruckMark className="w-full" first="fill-primary" second="fill-ink" wheel="stroke-ink" />
      ) : null}
      {name && (item.kind === "receive" || item.kind === "pick") ? (
        <PackArt className={cn("size-full", toneOf(name).art)} kind={packKindOf(name)} />
      ) : null}
    </span>
  );
}
