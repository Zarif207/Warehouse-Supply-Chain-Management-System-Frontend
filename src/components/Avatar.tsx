import { cn } from "@/lib/cn";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";

type TAvatarProps = { name: string; className?: string };

// A person or a company in a round mark with their initials; the name stands beside it (UI-18).
export function Avatar(props: TAvatarProps) {
  const { name, className } = props;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-strong text-caption-sm font-semibold text-ink",
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
