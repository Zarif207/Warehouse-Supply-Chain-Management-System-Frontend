import { cn } from "@/lib/cn";
import { getInitials } from "@/modules/company/workspace-shell/workspace-labels";

// A buying company as a black square with its initials; the name stands beside it.
export function CompanyMark(props: { name: string; className?: string }) {
  const { name, className } = props;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-sm bg-ink text-caption-sm font-semibold text-canvas",
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
