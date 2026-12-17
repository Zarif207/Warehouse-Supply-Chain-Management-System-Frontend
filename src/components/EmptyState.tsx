import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type TEmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  // Usually one button, such as "Clear filters" or "Add product".
  action?: ReactNode;
  className?: string;
};

// For a list that has no rows. A failed load is not empty: use ErrorState for that.
export function EmptyState(props: TEmptyStateProps) {
  const { icon: Icon, title, description, action, className } = props;

  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-16 text-center", className)}>
      <span className="flex size-12 items-center justify-center rounded-full bg-surface-soft text-muted">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <p className="text-title-md">{title}</p>
      {description && <p className="max-w-md text-body-sm text-muted">{description}</p>}
      {action}
    </div>
  );
}
