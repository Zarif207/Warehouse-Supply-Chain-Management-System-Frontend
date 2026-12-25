import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Skeleton } from "@/components/ui/skeleton";

const avatarColors = [
  "bg-info-soft text-link",
  "bg-success-soft text-success",
  "bg-warning-soft text-warning",
  "bg-primary-soft text-primary-text",
];

// The same name always gets the same colour.
function getAvatarColor(name: string) {
  const sum = [...name].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  return avatarColors[sum % avatarColors.length];
}

export function Initials(props: { name: string }) {
  const letters = props.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full text-caption font-semibold",
        getAvatarColor(props.name),
      )}
    >
      {letters}
    </span>
  );
}

// Same shape and height as a row with initials, a name and a line under it.
export function RowsSkeleton(props: { rows?: number }) {
  return (
    <div className="flex flex-col" aria-busy="true">
      {Array.from({ length: props.rows ?? 4 }, (_, index) => (
        <div key={index} className="flex h-18 items-center gap-4">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <Skeleton className="h-10 flex-1" />
        </div>
      ))}
    </div>
  );
}

export function CheckList(props: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {props.items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-body-md">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success text-canvas">
            <Check className="size-4" strokeWidth={3} aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
